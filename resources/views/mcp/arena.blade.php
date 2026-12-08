<x-mcp::app :title="$title">
    <x-slot:head>
        <style>body{margin:0;background:transparent;font-family:system-ui,sans-serif}{!! $style !!}</style>
        <script type="module">
        {!! $script !!}

        createMcpApp(async (app) => {
            const root = document.getElementById('arena');
            app.autoResize();
            app.onToolResult((result) => {
                const match = result.structuredContent;
                if (result.isError || !match?.rounds) {
                    root.textContent = result.content?.[0]?.text ?? '';
                    return;
                }
                createArena(root, match, { onOpen: (url) => app.openLink(url) });
            });
        });
        </script>
    </x-slot:head>

    <div id="arena"></div>
</x-mcp::app>
