<script>
  import { selectedArticle } from "$lib/js/stores.js"; 
  import ArticleNavbar from "../../lib/components/ArticleNavbar.svelte";
  import SearchAndSort from "$lib/components/SearchAndSort.svelte";
  import { onMount } from "svelte";
  import { ARTICLE_URL } from "$lib/js/api-urls.js";
  import { goto } from "$app/navigation";
  
  let searchQuery = "";
  let sortOption = "newest";
  let searchType = "title"; // 新增：搜索模式，默认为按标题搜索
  let articles = [];
  let page = 1;
  let limit = 10;

  async function fetchArticles() {
    // 构造查询字符串，确保传递 search、orderBy（即 sortOption）和 searchType 参数
    const url = `${ARTICLE_URL}?search=${encodeURIComponent(searchQuery)}&orderBy=${encodeURIComponent(sortOption)}&searchType=${encodeURIComponent(searchType)}&page=${page}&limit=${limit}`;
    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok) {
      console.error("Failed to fetch articles:", data.error || data.message);
      articles = [];
    } else {
      articles = data.articles || data;
    }
  }

  const handleSearch = (query) => {
    searchQuery = query;
    page = 1; // 重置页码
    fetchArticles();
  };

  const handleSortChange = (option) => {
    sortOption = option;
    page = 1; // 重置页码
    fetchArticles();
  };

  // 处理组件派发的 updateArticles 事件，同时更新搜索模式（searchType）
  const handleConfirm = (event) => {
    const { search, sort, searchType: mode } = event.detail;
    searchQuery = search;
    sortOption = sort;
    searchType = mode;
    page = 1; // 重置页码
    fetchArticles();
  };

  function handleSelectArticle(article) {
    goto(`/articles/${article.id}`); 
  };

  function prevPage() {
    if (page > 1) {
      page -= 1;
      fetchArticles();
    }
  }

  function nextPage() {
    // 根据实际情况判断是否存在下一页
    page += 1;
    fetchArticles();
  }

  onMount(() => {
    fetchArticles();
  });
</script>

<div class="container">
  <div class="sidebar">
    <SearchAndSort 
      searchQuery={searchQuery} 
      sortOption={sortOption} 
      bind:searchType={searchType}
      onSearch={handleSearch} 
      onSortChange={handleSortChange}
      on:updateArticles={handleConfirm}
    />
    <ArticleNavbar {articles} on:ArticleSelected={e => handleSelectArticle(e.detail)} />
    <div class="pagination">
      <button on:click={prevPage} disabled={page === 1}>Previous</button>
      <span>Page {page}</span>
      <button on:click={nextPage}>Next</button>
    </div>
  </div>

    <div class="content">
      <slot />
    </div>
</div>

<style>
  .container {
    display: flex;
    justify-content: space-between;  /* ✅ 让 sidebar 和 content 有间距 */
    align-items: flex-start;
    width: 100%;
    max-width: 1600px;
    margin: 0 auto;
    gap: 30px;  /* ✅ 增加 sidebar 和 content 之间的间距 */
}
  .sidebar {
    width: 25%; /* ✅ 增加 sidebar 宽度 */
    max-width: 300px; /* ✅ 避免 sidebar 过小 */
    padding: 1rem;
  }

  .content {
    flex-grow: 1; /* ✅ 让内容区域填满剩余空间 */
    max-width: 75%; /* ✅ 限制内容区域大小 */
    padding: 1rem;
  }

  .pagination {
    margin-top: 1rem;
    display: flex;
    gap: 10px;
    align-items: center;
  }

  .pagination button {
    padding: 6px 12px;
    font-size: 14px;
    border: none;
    border-radius: 4px;
    background-color: #007bff;
    color: white;
    cursor: pointer;
  }

  .pagination button:disabled {
    background-color: #ccc;
    cursor: not-allowed;
  }
</style>