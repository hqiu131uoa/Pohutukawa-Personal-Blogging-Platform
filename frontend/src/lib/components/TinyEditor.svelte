<script>
    import { onMount, onDestroy } from 'svelte';
    let editorId = 'editor-' + Math.random().toString(36).substr(2, 9);
    let content = '';
    let tinymce; 
  
    onMount(async () => {

      const tinymceModule = await import('tinymce/tinymce');
      tinymce = tinymceModule.default || tinymceModule;
  

      await import('tinymce/icons/default');
      await import('tinymce/themes/silver');
      await import('tinymce/plugins/image');
      await import('tinymce/plugins/link');
      await import('tinymce/plugins/lists');
      await import('tinymce/plugins/table');
      await import('tinymce/plugins/code');
      await import('tinymce/plugins/autoresize');
  
      tinymce.init({
        selector: `#${editorId}`,
        plugins: 'link image lists table code autoresize',
        toolbar: 'undo redo | bold italic | alignleft aligncenter alignright | bullist numlist outdent indent | link image table code',
        height: 400,
        menubar: false,
        base_url: '/tinymce',
        dialog_type: 'modal',
        setup: (editor) => {
          editor.on('Change', () => {
            content = editor.getContent();
          });
        }
      });
    });
  
    onDestroy(() => {
      if (tinymce) {
        tinymce.remove(`#${editorId}`);
      }
    });
  
    export let value = content;
  </script>
  
  <textarea id="{editorId}" bind:value={value}></textarea>
  
  <style>
  
  </style>