<script>
    import CommentsStructure from "./CommentsStructure.svelte";
    export let articleId;
</script>

<h1>Article Title</h1>
<p>Article content goes here...</p>

<CommentsStructure articleId={articleId} />