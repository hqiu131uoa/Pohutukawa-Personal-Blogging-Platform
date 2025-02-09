
<script>
    import TinyEditor from "$lib/components/TinyEditor.svelte";
    let postContent = ''; 
  
    function submitPost() {
      fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: postContent })
      })
        .then(res => res.json())
        .then(data => console.log('Post saved:', data))
        .catch(err => console.error('Error:', err));
    }
</script>

<svelte:head>
    <title>Wrting New Article</title>
</svelte:head>
  
  
  <TinyEditor bind:value={postContent} />
  
  <button on:click={submitPost}>Post your article</button>