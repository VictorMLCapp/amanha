// Supply Visibility Web App JavaScript
const API_BASE = 'http://localhost:3000/api';

class App {
    constructor() {
        this.unidades = [];
        this.itens = [];
        this.estoques = [];
        this.chartInstance = null;
        this.currentSection = 'dashboard';
        
        this.init();
    }

    async init() {
        this.setupNavigation();
        await this.loadData();
        this.setupForms();
        this.loadDashboard();
    }

    setupNavigation() {
        document.querySelectorAll('[data-section]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const section = e.target.closest('[data-section]').getAttribute('data-section');
                this.showSection(section);
                
                // Update active nav link
                document.querySelectorAll('.nav-link').forEach(nav => nav.classList.remove('active'));
                e.target.closest('.nav-link').classList.add('active');
            });
        });
    }

    showSection(sectionName) {
        // Hide all sections
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });
        
        // Show target section
        const targetSection = document.getElementById(sectionName);
        if (targetSection) {
            targetSection.classList.add('active');
            this.currentSection = sectionName;
            
            // Refresh section-specific data
            if (sectionName === 'dashboard') {
                this.loadDashboard();
            }
        }
    }

    async loadData() {
        try {
            console.log('🔄 Carregando dados da API...');
            
            // Load all data in parallel
            const [unidades, itens, estoques] = await Promise.all([
                this.fetchAPI('/unidades'),
                this.fetchAPI('/itens'),
                this.fetchAPI('/estoques')
            ]);

            this.unidades = unidades || [];
            this.itens = itens || [];
            this.estoques = estoques || [];
            
            console.log('✅ Dados carregados:', {
                unidades: this.unidades.length,
                itens: this.itens.length,
                estoques: this.estoques.length
            });

            this.updateUI();
        } catch (error) {
            console.error('❌ Erro ao carregar dados:', error);
            this.showAlert('Erro ao carregar dados da API', 'danger');
        }
    }

    async fetchAPI(endpoint) {
        try {
            const response = await fetch(`${API_BASE}${endpoint}`);
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            console.error(`❌ Erro na API ${endpoint}:`, error);
            return null;
        }
    }

    updateUI() {
        this.updateSelects();
        this.updateTables();
        this.updateStats();
    }

    updateSelects() {
        // Update all unit selects
        document.querySelectorAll('select[id$="-apontar"], select[id$="-alerta"], select[id$="-reposicao"]').forEach(select => {
            if (select.id.includes('unidade')) {
                select.innerHTML = '<option value="">Selecione uma unidade</option>';
                this.unidades.forEach(unidade => {
                    select.innerHTML += `<option value="${unidade.id}">${unidade.nome}</option>`;
                });
            }
        });

        // With all itens selects  
        document.querySelectorAll('select[id$="-apontar"], select[id$="-alerta"], select[id$="-reposicao"]').forEach(select => {
            if (select.id.includes('item')) {
                select.innerHTML = '<option value="">Selecione um item</option>';
                this.itens.forEach(item => {
                    select.innerHTML += `<option value="${item.id}">${item.item.nome}</option>`;
                });
            }
        });
    }

    updateTables() {
        this.updateUnidadesTable();
        this.updateItensTable();
        this.updateestoquesTable();
    }

    updateUnidadesTable() {
        const tbody = document.getElementById('lista-unidades');
        if (!tbody) return;

        if (this.unidades.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" class="text-center text-muted">Nenhuma unidade encontrada</td></tr>';
            return;
        }

        tbody.innerHTML = this.unidades.map(unidade => `
            <tr>
                <td>${unidade.id}</td>
                <td><strong>${unidade.nome}</strong></td>
                <td>${unidade.endereco}</td>
                <td>${unidade.responsavel}</td>
                <td><span class="badge bg-success">${unidades.status || 'Ativa'}</span></td>
            </tr>
        `).join('');
    }

    updateItensTable() {
        const tbody = document.getElementById('lista-itens');
        if (!tbody) return;

        if (this.itens.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted">Nenhum item encontrado</td></tr>';
            return;
        }

        tbody.innerHTML = this.itens.map(item => `
            <tr>
                <tr>
                        <td>${item.id}</td>
                <td><strong>${item.nome}</strong></td>
                <td>${item.descricao || '-'}</td>
                <td><span class="badge bg-info">${item.unidadeMedida}</span></td>
                <td>R$ ${parseFloat(item.custoUnitario).toFixed(2)}</td>
                <td><span class="badge bg-warning">${item.estoqueMinimoGlobal}</span></td>
            </tr>
        `).join('');
    }

    updateEstoqueTable() {
        const tbody = document.getElementById('lista-estoques');
        if (!tbody) return;

        if (this.estoques.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted">Nenhum estoque encontrado</td></tr>';
            return;
        }

        tbody.innerHTML = this.estoques.map(estoque => {
            const statusClass = estoque.quantidadeAtual < estoque.quantidadeMinima ? 'bg-danger' : 
                             estoque.quantidadeAtual < estoque.quantidadeIdeal ? 'bg-warning' : 'bg-success';
            const statusText = estoque.quantidadeAtual < estoque.quantidadeMinima ? 'Crítico' : 
                             estoque.quantidadeAtual < estoque.quantidadeIdeal ? 'Baixo' : 'OK';
            
            return `
                <tr>
                    <tr>
                        <td><strong>${this.getUnidadeName(estoque.unidadeId)}</strong></td>
                    <td>

                    <strong>${this.getItemName(estoque.itemId)}</strong></td>
                    <td><span class="fw-bold">${estoque.quantidadeAtual}</span></td>
                    <td>${estoque.quantidadeIdeal}</td>
                    <td>${estoque.quantidadeMinima}</td>
                    <td><span class="badge ${statusClass}">${statusText}</span></td>
                </tr>
            `;
        }).join('');
    }

    updateStats() {
        document.getElementById('total-itens').textContent = this.itens.length;
        document.getElementById('total-unidades').textContent = this.unidades.length;
        document.getElementById('total-alertas').textContent = this.calculateAlerts();
        document.getElementById('consumo-hoje').textContent = this.generateRandomConsumption();
    }

    calculateAlerts() {
        return this.estoques.filter(estoque => 
            estoque.quantidadeAtual < estoque.quantidadeMinima
        ).length;
    }

    generateRandomConsumption() {
        return Math.floor(Math.random() * 50) + 20;
    }

    loadDashboard() {
        this.updateStats();
        setTimeout(() => {
            this.loadChart();
            this.loadAlertas();
            this.loadActivityTable();
        }, 100);
    }

    loadChart() {
        const ctx = document.getElementById('consumoChart');
        if (!ctx) return;

        // Destroy existing chart
        if (this.chartInstance) {
            this.chartInstance.destroy();
        }

        // Create new chart
        this.chartInstance = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
                datasets: [{
                    label: 'Consumo Mensal',
                    data: [Math.floor(Math.random() * 50) + 30, 
                           Math.floor(Math.random() * 50) + 25, 
                    Math.floor(Math.random() * 50) + 35, 
                           Math.floor(Math.random() * 50) + 20, 
                           Math.floor(Math.random() * 50) + 40, 
                           Math.floor(Math.random() * 50) + 35],
                    borderColor: '#020381',
                    backgroundColor: 'rgba(2, 3, 129, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
            responsive: true,
                plugins: {
                    legend: {
                        position: 'top',
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }

    loadAlertas() {
        const container = document.getElementById('alertas-recentes');
        if (!container) return;

        const alertas = this.estoques
            .filter(estoque => estoque.quantidadeAtual < estoque.quantidadeMinima)
            .slice(0, 3);

        if (alertas.length === 0) {
            container.innerHTML = `
                <div class="text-center text-success py-3">
                    <i class="fas fa-check-circle mb-2"></i>
                    <p class="mb-0">Nenhum alerta ativo</p>
                    <small>Todos os estoques estão normais</small>
                </div>
            `;
        } else {
            container.innerHTML = alertas.map(estoque => `
                <div class="alert alert-warning mb-2">
                    <i class="fas fa-exclamation-triangle me-2"></i>
                    <small><strong>${this.getUnidadeName(estoque.unidadeId)}</strong> - Item em falta</small>
                </div>
        `).join('');
        }
    }

    loadActivityTable() {
        const tbody = document.getElementById('atividade-tabela');
        if (!tbody) return;

        // Simulate recent activity
        const actividades = [
            { unidade: this.getUnidadeName(1), item: this.getItemName(1), qtd: 10, responsavel: 'João Silva', horario: new Date().toLocaleString() },
            { unidade: this.getUnidadeName(2), item: this.getItemName(2)}]}}</script>