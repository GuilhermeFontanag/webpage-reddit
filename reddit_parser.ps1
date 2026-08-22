$n8nFile = "C:\Users\52292481812\.gemini\antigravity-ide\brain\da6a7e91-2700-4b49-9fe9-16569202b59d\.system_generated\steps\21\content.md"
$autoFile = "C:\Users\52292481812\.gemini\antigravity-ide\brain\da6a7e91-2700-4b49-9fe9-16569202b59d\.system_generated\steps\24\content.md"
$outputFile = "C:\Users\52292481812\Documents\Antigravity_task\sabado_2\reddit_results.md"

function Parse-RedditFileRegex {
    param([string]$filePath)
    $content = Get-Content $filePath -Raw -Encoding UTF8
    
    $posts = @()
    # Find all post objects by looking for "kind": "t3" and extracting the data dictionary
    $matches = [regex]::Matches($content, '\{"kind": "t3", "data": \{(.*?)\}\}(?:, \{"kind"|\}\])', [System.Text.RegularExpressions.RegexOptions]::Singleline)
    
    foreach ($match in $matches) {
        $postData = $match.Groups[1].Value
        
        $titleMatch = [regex]::Match($postData, '"title": "(.*?)"(?:,|$)')
        $scoreMatch = [regex]::Match($postData, '"score": (\d+)')
        $commentsMatch = [regex]::Match($postData, '"num_comments": (\d+)')
        $urlMatch = [regex]::Match($postData, '"permalink": "(.*?)"')
        
        if ($titleMatch.Success) {
            $score = if ($scoreMatch.Success) { [int]$scoreMatch.Groups[1].Value } else { 0 }
            $comments = if ($commentsMatch.Success) { [int]$commentsMatch.Groups[1].Value } else { 0 }
            $engagement = $score + $comments
            $title = $titleMatch.Groups[1].Value -replace '\\"', '"'
            $url = "https://reddit.com" + $urlMatch.Groups[1].Value
            
            $posts += [PSCustomObject]@{
                Title = $title
                Url = $url
                Score = $score
                Comments = $comments
                Engagement = $engagement
            }
        }
    }
    
    return $posts | Sort-Object -Property Engagement -Descending | Select-Object -First 5
}

"# Top 5 Posts de Engajamento e Relevância`n" | Out-File $outputFile -Encoding utf8

"## Tópico: n8n`n" | Out-File $outputFile -Append -Encoding utf8
$n8nPosts = Parse-RedditFileRegex -filePath $n8nFile
$i = 1
foreach ($post in $n8nPosts) {
    "$i. **[$($post.Title)]($($post.Url))**" | Out-File $outputFile -Append -Encoding utf8
    "   - **Score (Upvotes):** $($post.Score)" | Out-File $outputFile -Append -Encoding utf8
    "   - **Comentários:** $($post.Comments)" | Out-File $outputFile -Append -Encoding utf8
    "   - **Engajamento Total:** $($post.Engagement)`n" | Out-File $outputFile -Append -Encoding utf8
    $i++
}

"## Tópico: Automação`n" | Out-File $outputFile -Append -Encoding utf8
$autoPosts = Parse-RedditFileRegex -filePath $autoFile
$i = 1
foreach ($post in $autoPosts) {
    "$i. **[$($post.Title)]($($post.Url))**" | Out-File $outputFile -Append -Encoding utf8
    "   - **Score (Upvotes):** $($post.Score)" | Out-File $outputFile -Append -Encoding utf8
    "   - **Comentários:** $($post.Comments)" | Out-File $outputFile -Append -Encoding utf8
    "   - **Engajamento Total:** $($post.Engagement)`n" | Out-File $outputFile -Append -Encoding utf8
    $i++
}

Write-Host "Regex processamento concluído!"
