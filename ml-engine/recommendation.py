import json
import os
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

def main():
    # Setup paths
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    db_dir = os.path.join(base_dir, 'database')
    input_file = os.path.join(db_dir, 'seed-data.json')
    output_file = os.path.join(db_dir, 'ml-recommendations.json')

    # Load Database
    print("Loading seed-data.json...")
    with open(input_file, 'r', encoding='utf-8') as f:
        products = json.load(f)

    if not products:
        print("Error: No products found.")
        return

    # Create DataFrame
    df = pd.DataFrame(products)

    # Content-based string creation: combine niche (weighted x3), category (weighted x2), and tags
    def create_features(row):
        category = row.get('category', '').lower()
        niche = row.get('niche', '').lower()
        tags = " ".join([tag.lower() for tag in row.get('tags', [])])
        # niche listed thrice and category twice adds semantic weight specifically to them
        return f"{niche} {niche} {niche} {category} {category} {tags}"

    df['features'] = df.apply(create_features, axis=1)

    # Initialize TF-IDF Vectorizer
    print("Computing TF-IDF Matrix...")
    tfidf = TfidfVectorizer(stop_words='english')
    tfidf_matrix = tfidf.fit_transform(df['features'])

    # Compute Cosine Similarity Matrix
    print("Calculating Cosine Similarity...")
    cosine_sim = cosine_similarity(tfidf_matrix, tfidf_matrix)

    # Build recommendations dictionary mapping ID to list of similar IDs
    recommendations = {}
    
    for idx, row in df.iterrows():
        product_id = row['id']
        # Get pairwise similarity scores for all products
        sim_scores = list(enumerate(cosine_sim[idx]))
        
        # Sort them based on similarity scores (descending)
        sim_scores = sorted(sim_scores, key=lambda x: x[1], reverse=True)
        
        # Get the scores of the 6 most similar products (ignore the first one which is itself)
        top_scores = sim_scores[1:7]
        
        # Extract the product IDs
        similar_ids = [df.iloc[i[0]]['id'] for i in top_scores]
        recommendations[product_id] = similar_ids

    # Output to JSON
    with open(output_file, 'w', encoding='utf-8') as f:
        json.dump(recommendations, f, indent=2)

    print(f"Success! Model output saved to {output_file}")


if __name__ == '__main__':
    main()
