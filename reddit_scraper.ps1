$topics = @("n8n", "automação")
$outputFile = "reddit_results.md"

"# Top 5 Posts de Engajamento`n" | Out-File $outputFile -Encoding utf8

foreach ($topic in $topics) {
    "## Tópico: $topic`n" | Out-File $outputFile -Append -Encoding utf8
    
    $url = "https://www.reddit.com/search.json?q=$topic&sort=new&limit=100"
    
    try {
        $response = Invoke-RestMethod -Uri $url -Headers @{"User-Agent" = "Mozilla/5.0"}
        $posts = $response.data.children | ForEach-Object {
            $post = $_.data
            $score = $post.score
            $comments = $post.num_comments
            $engagement = $score + $comments
            
            [PSCustomObject]@{
                Title = $post.title
                Url = $post.url
                Score = $score
                Comments = $comments
                Engagement = $engagement
            }
        }
        
        $topPosts = $posts | Sort-Object -Property Engagement -Descending | Select-Object -First 5
        
        $i = 1
        foreach ($post in $topPosts) {
            "$i. **[$($post.Title)]($($post.Url))**" | Out-File $outputFile -Append -Encoding utf8
            "   - **Score (Upvotes):** $($post.Score)" | Out-File $outputFile -Append -Encoding utf8
            "   - **Comentários:** $($post.Comments)" | Out-File $outputFile -Append -Encoding utf8
            "   - **Engajamento Total:** $($post.Engagement)`n" | Out-File $outputFile -Append -Encoding utf8
            $i++
        }
    } catch {
        Write-Host "Erro: $_"
        "Erro ao buscar o tópico $topic`n" | Out-File $outputFile -Append -Encoding utf8
    }
}
Write-Host "Done"
