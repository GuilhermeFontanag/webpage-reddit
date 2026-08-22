import urllib.request
import urllib.parse
import json
import ssl

def fetch_top_reddit_posts(query):
    url = f"https://www.reddit.com/search.json?q={urllib.parse.quote(query)}&sort=new&limit=100"
    
    # Create an unverified SSL context just in case
    context = ssl._create_unverified_context()
    
    req = urllib.request.Request(
        url, 
        data=None, 
        headers={
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
    )
    
    try:
        response = urllib.request.urlopen(req, context=context)
        data = json.loads(response.read().decode('utf-8'))
        
        posts = []
        if 'data' in data and 'children' in data['data']:
            for child in data['data']['children']:
                post_data = child['data']
                title = post_data.get('title', '')
                url = post_data.get('url', '')
                score = post_data.get('score', 0)
                num_comments = post_data.get('num_comments', 0)
                # Engagement metric: score + comments
                engagement = score + num_comments
                
                posts.append({
                    'title': title,
                    'url': url,
                    'score': score,
                    'num_comments': num_comments,
                    'engagement': engagement
                })
        
        # Sort by engagement descending
        posts.sort(key=lambda x: x['engagement'], reverse=True)
        
        return posts[:5]
    except Exception as e:
        print(f"Error fetching for {query}: {e}")
        return []

topics = ['n8n', 'automação']
results = {}

for topic in topics:
    results[topic] = fetch_top_reddit_posts(topic)

with open('reddit_results.md', 'w', encoding='utf-8') as f:
    f.write("# Top 5 Posts de Engajamento\n\n")
    for topic, posts in results.items():
        f.write(f"## Tópico: {topic}\n\n")
        if not posts:
            f.write("Nenhum post encontrado ou ocorreu um erro.\n\n")
        for i, post in enumerate(posts, 1):
            f.write(f"{i}. **[{post['title']}]({post['url']})**\n")
            f.write(f"   - **Score (Upvotes):** {post['score']}\n")
            f.write(f"   - **Comentários:** {post['num_comments']}\n")
            f.write(f"   - **Engajamento Total:** {post['engagement']}\n\n")

print("Done. Results written to reddit_results.md")
