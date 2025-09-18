document.addEventListener('DOMContentLoaded', async () => {
    const navbarContainer = document.getElementById('navbar-container');
    const contentContainer = document.getElementById('content-container');
    const footerContainer = document.getElementById('footer-container');

    // Função para carregar um arquivo HTML (não muda)
    async function loadHTML(path, targetElement) {
        try {
            const response = await fetch(path);
            if (!response.ok) {
                throw new Error(`Erro ao carregar o arquivo: ${response.statusText}`);
            }
            const htmlContent = await response.text();
            targetElement.innerHTML = htmlContent;
        } catch (error) {
            console.error('Falha ao carregar o conteúdo:', error);
            targetElement.innerHTML = `<p>Ocorreu um erro ao carregar o componente.</p>`;
        }
    }

    // Função para configurar a navegação (não muda)
    function setupNavigation() {
        const navLinks = document.querySelectorAll('.nav-links a');
        navLinks.forEach(link => {
            link.addEventListener('click', (event) => {
                event.preventDefault();
                const page = event.target.dataset.page;
                if (page) {
                    loadHTML(`pages/${page}`, contentContainer);
                }
            });
        });
    }

    // Carrega a navbar e o footer usando async/await
    try {
        await loadHTML('components/navbar.html', navbarContainer);
        setupNavigation(); // Configura a navegação após o navbar ser carregado
        await loadHTML('components/footer.html', footerContainer);
        await loadHTML('pages/home.html', contentContainer); // Carrega a página inicial por padrão
    } catch (error) {
        console.error("Erro durante a inicialização:", error);
    }
});