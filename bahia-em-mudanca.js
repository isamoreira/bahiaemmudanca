// ===================================
// Bahia em Mudança - JavaScript
// ===================================

// Dados dos Municípios e Entregas
const municipiosData = {
    "Salvador": {
        entregas: [
            {
                id: 1,
                titulo: "Requalificação do Centro Histórico",
                tipo: "Infraestrutura",
                resumo: "Restauração de monumentos históricos e melhoria da infraestrutura turística",
                investimento: "R$ 45 milhões",
                beneficiarios: "2 milhões",
                status: "em-andamento",
                percentual: 75,
                descricao: "Projeto de revitalização do Centro Histórico de Salvador, incluindo restauração de fachadas, pavimentação de ruas históricas, iluminação LED e implantação de sistema de videomonitoramento. A iniciativa visa preservar o patrimônio cultural e impulsionar o turismo na região.",
                imagens: [
                    "https://picsum.photos/900/400?random=1",
                    "https://picsum.photos/900/400?random=2",
                    "https://picsum.photos/900/400?random=3",
                    "https://picsum.photos/900/400?random=4"
                ]
            },
            {
                id: 2,
                titulo: "Hospital Metropolitano de Salvador",
                tipo: "Saúde",
                resumo: "Ampliação e modernização com 200 novos leitos",
                investimento: "R$ 120 milhões",
                beneficiarios: "3.5 milhões",
                status: "em-andamento",
                percentual: 60,
                descricao: "Ampliação do Hospital Metropolitano com construção de nova ala, aquisição de equipamentos de última geração e contratação de equipe especializada. O projeto aumentará a capacidade de atendimento em 40% e incluirá centro de trauma e UTI neonatal.",
                imagens: [
                    "https://picsum.photos/900/400?random=5",
                    "https://picsum.photos/900/400?random=6",
                    "https://picsum.photos/900/400?random=7"
                ]
            },
            {
                id: 3,
                titulo: "Parque Linear do Rio Camarajipe",
                tipo: "Meio Ambiente",
                resumo: "Criação de área verde com ciclovia e pista de caminhada",
                investimento: "R$ 28 milhões",
                beneficiarios: "500 mil",
                status: "concluido",
                percentual: 100,
                descricao: "Implantação de parque linear às margens do Rio Camarajipe, com despoluição do rio, plantio de 5 mil árvores, construção de ciclovia de 8km, pistas de caminhada, academia ao ar livre e áreas de lazer para famílias.",
                imagens: [
                    "https://picsum.photos/900/400?random=8",
                    "https://picsum.photos/900/400?random=9"
                ]
            }
        ]
    },
    "Feira de Santana": {
        entregas: [
            {
                id: 4,
                titulo: "Centro de Convenções e Eventos",
                tipo: "Infraestrutura",
                resumo: "Construção de moderno espaço para eventos e feiras",
                investimento: "R$ 65 milhões",
                beneficiarios: "700 mil",
                status: "em-andamento",
                percentual: 85,
                descricao: "Construção do maior centro de convenções do interior da Bahia, com capacidade para 5 mil pessoas, salas modulares, infraestrutura tecnológica completa e estacionamento para 800 veículos. O espaço fortalecerá a economia local através do turismo de negócios.",
                imagens: [
                    "https://picsum.photos/900/400?random=10",
                    "https://picsum.photos/900/400?random=11",
                    "https://picsum.photos/900/400?random=12"
                ]
            },
            {
                id: 5,
                titulo: "Escola Técnica Estadual de Feira",
                tipo: "Educação",
                resumo: "Nova escola com 1.200 vagas em cursos profissionalizantes",
                investimento: "R$ 35 milhões",
                beneficiarios: "1.200 alunos",
                status: "concluido",
                percentual: 100,
                descricao: "Inauguração de escola técnica estadual oferecendo cursos de Informática, Administração, Logística e Enfermagem. A unidade conta com laboratórios modernos, biblioteca, quadra poliesportiva e auditório.",
                imagens: [
                    "https://picsum.photos/900/400?random=13",
                    "https://picsum.photos/900/400?random=14"
                ]
            }
        ]
    },
    "Vitória da Conquista": {
        entregas: [
            {
                id: 6,
                titulo: "Anel Viário de Vitória da Conquista",
                tipo: "Mobilidade",
                resumo: "Construção de via expressa de 22km contornando a cidade",
                investimento: "R$ 180 milhões",
                beneficiarios: "350 mil",
                status: "em-andamento",
                percentual: 45,
                descricao: "Construção de anel viário para desafogar o trânsito urbano, melhorar a logística regional e aumentar a segurança viária. A obra inclui 3 viadutos, 5 pontes e 12 rotatórias.",
                imagens: [
                    "https://picsum.photos/900/400?random=15",
                    "https://picsum.photos/900/400?random=16",
                    "https://picsum.photos/900/400?random=17"
                ]
            },
            {
                id: 7,
                titulo: "Universidade Estadual do Sudoeste - Nova Campus",
                tipo: "Educação",
                resumo: "Expansão com 4 novos blocos e 2 mil vagas",
                investimento: "R$ 95 milhões",
                beneficiarios: "2.000 alunos",
                status: "em-andamento",
                percentual: 70,
                descricao: "Ampliação da UESB com construção de novos blocos acadêmicos, laboratórios de pesquisa, biblioteca central e residência universitária. Serão criados 5 novos cursos de graduação e 3 programas de pós-graduação.",
                imagens: [
                    "https://picsum.photos/900/400?random=18",
                    "https://picsum.photos/900/400?random=19"
                ]
            }
        ]
    },
    "Camaçari": {
        entregas: [
            {
                id: 8,
                titulo: "Polo Industrial Sustentável",
                tipo: "Desenvolvimento",
                resumo: "Incentivos para empresas de energia renovável",
                investimento: "R$ 250 milhões",
                beneficiarios: "5 mil empregos",
                status: "em-andamento",
                percentual: 55,
                descricao: "Programa de atração de indústrias sustentáveis com foco em energia solar e eólica, oferecendo incentivos fiscais e infraestrutura completa. O projeto prevê a geração de 5 mil empregos diretos.",
                imagens: [
                    "https://picsum.photos/900/400?random=20",
                    "https://picsum.photos/900/400?random=21"
                ]
            }
        ]
    },
    "Itabuna": {
        entregas: [
            {
                id: 9,
                titulo: "Centro de Apoio ao Agricultor",
                tipo: "Agricultura",
                resumo: "Assistência técnica e distribuição de insumos",
                investimento: "R$ 18 milhões",
                beneficiarios: "3 mil produtores",
                status: "concluido",
                percentual: 100,
                descricao: "Implantação de centro de apoio oferecendo assistência técnica, capacitação, distribuição de sementes e mudas, além de facilitar o acesso a crédito rural. O projeto fortalece a agricultura familiar da região cacaueira.",
                imagens: [
                    "https://picsum.photos/900/400?random=22",
                    "https://picsum.photos/900/400?random=23"
                ]
            }
        ]
    },
    "Ilhéus": {
        entregas: [
            {
                id: 10,
                titulo: "Orla Turística de Ilhéus",
                tipo: "Turismo",
                resumo: "Revitalização de 8km de orla com calçadão e iluminação",
                investimento: "R$ 42 milhões",
                beneficiarios: "200 mil",
                status: "em-andamento",
                percentual: 80,
                descricao: "Modernização da orla com novo calçadão, ciclovias, quiosques padronizados, iluminação LED, paisagismo tropical e áreas de lazer. O projeto visa impulsionar o turismo e melhorar a qualidade de vida dos moradores.",
                imagens: [
                    "https://picsum.photos/900/400?random=24",
                    "https://picsum.photos/900/400?random=25",
                    "https://picsum.photos/900/400?random=26"
                ]
            }
        ]
    },
    "Juazeiro": {
        entregas: [
            {
                id: 11,
                titulo: "Sistema de Irrigação do São Francisco",
                tipo: "Agricultura",
                resumo: "Modernização de canais e distribuição de água",
                investimento: "R$ 85 milhões",
                beneficiarios: "8 mil produtores",
                status: "em-andamento",
                percentual: 65,
                descricao: "Modernização do sistema de irrigação com tecnologia de gotejamento, ampliação de canais e construção de reservatórios. O projeto beneficiará milhares de produtores rurais e aumentará a produtividade agrícola da região.",
                imagens: [
                    "https://picsum.photos/900/400?random=27",
                    "https://picsum.photos/900/400?random=28"
                ]
            }
        ]
    },
    "Lauro de Freitas": {
        entregas: [
            {
                id: 12,
                titulo: "Parque Tecnológico Metropolitano",
                tipo: "Tecnologia",
                resumo: "Hub de inovação e startups",
                investimento: "R$ 55 milhões",
                beneficiarios: "100 empresas",
                status: "planejado",
                percentual: 25,
                descricao: "Criação de parque tecnológico para fomentar startups, empresas de tecnologia e projetos de inovação. O espaço contará com incubadora, aceleradora, laboratórios e centro de treinamento.",
                imagens: [
                    "https://picsum.photos/900/400?random=29",
                    "https://picsum.photos/900/400?random=30"
                ]
            }
        ]
    },
    "Barreiras": {
        entregas: [
            {
                id: 13,
                titulo: "Terminal de Grãos do Oeste",
                tipo: "Agronegócio",
                resumo: "Estrutura logística para escoamento de produção",
                investimento: "R$ 120 milhões",
                beneficiarios: "5 mil produtores",
                status: "em-andamento",
                percentual: 50,
                descricao: "Construção de moderno terminal de grãos com capacidade de armazenagem de 200 mil toneladas, facilitando o escoamento da produção agrícola do oeste baiano e reduzindo custos logísticos.",
                imagens: [
                    "https://picsum.photos/900/400?random=31",
                    "https://picsum.photos/900/400?random=32"
                ]
            }
        ]
    },
    "Paulo Afonso": {
        entregas: [
            {
                id: 14,
                titulo: "Complexo Turístico das Cachoeiras",
                tipo: "Turismo",
                resumo: "Infraestrutura turística e centro de visitantes",
                investimento: "R$ 32 milhões",
                beneficiarios: "150 mil visitantes/ano",
                status: "em-andamento",
                percentual: 70,
                descricao: "Desenvolvimento de complexo turístico com mirantes, trilhas ecológicas, centro de visitantes, restaurante panorâmico e estrutura de apoio para valorizar as cachoeiras de Paulo Afonso.",
                imagens: [
                    "https://picsum.photos/900/400?random=33",
                    "https://picsum.photos/900/400?random=34"
                ]
            }
        ]
    },
    "Teixeira de Freitas": {
        entregas: [
            {
                id: 15,
                titulo: "Hospital Regional do Extremo Sul",
                tipo: "Saúde",
                resumo: "Unidade de alta complexidade para a região",
                investimento: "R$ 95 milhões",
                beneficiarios: "800 mil",
                status: "em-andamento",
                percentual: 40,
                descricao: "Construção de hospital regional de alta complexidade com 150 leitos, centro cirúrgico com 8 salas, UTI adulto e pediátrica, hemodiálise e serviços de diagnóstico por imagem.",
                imagens: [
                    "https://picsum.photos/900/400?random=35",
                    "https://picsum.photos/900/400?random=36"
                ]
            }
        ]
    },
    "Alagoinhas": {
        entregas: [
            {
                id: 16,
                titulo: "Centro Logístico Integrado",
                tipo: "Infraestrutura",
                resumo: "Terminal de cargas e centro de distribuição",
                investimento: "R$ 48 milhões",
                beneficiarios: "200 empresas",
                status: "planejado",
                percentual: 20,
                descricao: "Implantação de centro logístico estratégico para distribuição de mercadorias, aproveitando a localização privilegiada de Alagoinhas. O projeto inclui terminal de cargas, galpões e área administrativa.",
                imagens: [
                    "https://picsum.photos/900/400?random=37",
                    "https://picsum.photos/900/400?random=38"
                ]
            }
        ]
    },
    "Jequié": {
        entregas: [
            {
                id: 17,
                titulo: "Cidade da Música e Cultura",
                tipo: "Cultura",
                resumo: "Complexo cultural com teatro e escola de música",
                investimento: "R$ 38 milhões",
                beneficiarios: "100 mil",
                status: "em-andamento",
                percentual: 55,
                descricao: "Construção de complexo cultural com teatro para 800 pessoas, escola de música, biblioteca temática, salas de ensaio e estúdio de gravação, valorizando a tradição musical de Jequié.",
                imagens: [
                    "https://picsum.photos/900/400?random=39",
                    "https://picsum.photos/900/400?random=40"
                ]
            }
        ]
    },
    "Senhor do Bonfim": {
        entregas: [
            {
                id: 18,
                titulo: "Adutora do Semiárido",
                tipo: "Saneamento",
                resumo: "Ampliação do abastecimento de água tratada",
                investimento: "R$ 72 milhões",
                beneficiarios: "150 mil",
                status: "em-andamento",
                percentual: 60,
                descricao: "Construção de adutora de 85km para levar água tratada a comunidades rurais e distritos, com implantação de reservatórios e rede de distribuição, garantindo segurança hídrica para a região.",
                imagens: [
                    "https://picsum.photos/900/400?random=41",
                    "https://picsum.photos/900/400?random=42"
                ]
            }
        ]
    },
    "Guanambi": {
        entregas: [
            {
                id: 19,
                titulo: "Polo de Confecções e Moda",
                tipo: "Desenvolvimento",
                resumo: "Centro de produção e capacitação têxtil",
                investimento: "R$ 28 milhões",
                beneficiarios: "500 empreendedores",
                status: "concluido",
                percentual: 100,
                descricao: "Implantação de polo têxtil com unidades fabris compartilhadas, centro de design, showroom e escola de moda. O projeto fortalece a economia criativa e gera oportunidades para empreendedores locais.",
                imagens: [
                    "https://picsum.photos/900/400?random=43",
                    "https://picsum.photos/900/400?random=44"
                ]
            }
        ]
    }
};

// Estado da aplicação
let municipioAtivo = null;
let entregaAtiva = null;
let imagemAtiva = 0;

// ===================================
// Inicialização
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    carregarMunicipios();
    configurarEventos();
});

// ===================================
// Carregar lista de municípios
// ===================================
function carregarMunicipios() {
    const municipiosList = document.getElementById('municipiosList');
    const municipios = Object.keys(municipiosData).sort();
    
    municipiosList.innerHTML = '';
    
    municipios.forEach(municipio => {
        const totalEntregas = municipiosData[municipio].entregas.length;
        const div = document.createElement('div');
        div.className = 'municipio-item';
        div.dataset.municipio = municipio;
        div.innerHTML = `
            <span class="municipio-name">${municipio}</span>
            <span class="municipio-count">${totalEntregas}</span>
        `;
        div.addEventListener('click', () => selecionarMunicipio(municipio));
        municipiosList.appendChild(div);
    });
}

// ===================================
// Configurar eventos
// ===================================
function configurarEventos() {
    // Busca de municípios
    const searchInput = document.getElementById('searchMunicipio');
    searchInput.addEventListener('input', (e) => {
        const termo = e.target.value.toLowerCase();
        const items = document.querySelectorAll('.municipio-item');
        
        items.forEach(item => {
            const municipio = item.dataset.municipio.toLowerCase();
            item.style.display = municipio.includes(termo) ? 'flex' : 'none';
        });
    });
    
    // Cliques no mapa
    const pins = document.querySelectorAll('.municipio-pin');
    pins.forEach(pin => {
        pin.addEventListener('click', function() {
            const municipio = this.dataset.municipio;
            selecionarMunicipio(municipio);
        });
    });
    
    // Modal
    const modal = document.getElementById('modalEntrega');
    const closeBtn = document.getElementById('closeModal');
    
    closeBtn.addEventListener('click', fecharModal);
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            fecharModal();
        }
    });
    
    // Navegação de imagens
    document.getElementById('prevImage').addEventListener('click', imagemAnterior);
    document.getElementById('nextImage').addEventListener('click', proximaImagem);
    
    // ESC para fechar modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            fecharModal();
        }
    });
}

// ===================================
// Selecionar município
// ===================================
function selecionarMunicipio(municipio) {
    municipioAtivo = municipio;
    
    // Atualizar UI da lista de municípios
    document.querySelectorAll('.municipio-item').forEach(item => {
        item.classList.toggle('active', item.dataset.municipio === municipio);
    });
    
    // Atualizar pins no mapa
    document.querySelectorAll('.municipio-pin').forEach(pin => {
        pin.classList.toggle('active', pin.dataset.municipio === municipio);
    });
    
    // Carregar entregas
    carregarEntregas(municipio);
}

// ===================================
// Carregar entregas do município
// ===================================
function carregarEntregas(municipio) {
    const header = document.getElementById('municipioSelecionado');
    const totalEntregasEl = document.getElementById('totalEntregas');
    const entregasList = document.getElementById('entregasList');
    
    const dados = municipiosData[municipio];
    const totalEntregas = dados.entregas.length;
    
    header.textContent = municipio;
    totalEntregasEl.textContent = `${totalEntregas} ${totalEntregas === 1 ? 'entrega' : 'entregas'}`;
    
    entregasList.innerHTML = '';
    
    dados.entregas.forEach(entrega => {
        const card = document.createElement('div');
        card.className = 'entrega-card';
        card.innerHTML = `
            <span class="tipo">${entrega.tipo}</span>
            <h3>${entrega.titulo}</h3>
            <p class="resumo">${entrega.resumo}</p>
            <div class="progress-mini">
                <div class="progress-mini-fill" style="width: ${entrega.percentual}%"></div>
            </div>
        `;
        card.addEventListener('click', () => abrirModal(entrega));
        entregasList.appendChild(card);
    });
}

// ===================================
// Abrir modal com detalhes da entrega
// ===================================
function abrirModal(entrega) {
    entregaAtiva = entrega;
    imagemAtiva = 0;
    
    const modal = document.getElementById('modalEntrega');
    
    // Preencher eixo (tipo) com cor correspondente
    const eixoEl = document.getElementById('modalEixo');
    if (eixoEl) {
        eixoEl.textContent = entrega.tipo;
        // Aplicar cor do eixo se existir
        if (typeof coresEixo !== 'undefined' && coresEixo[entrega.tipo]) {
            eixoEl.style.backgroundColor = coresEixo[entrega.tipo];
        } else {
            eixoEl.style.backgroundColor = '#25B7BC'; // cor padrão
        }
    }
    
    // Preencher informações
    document.getElementById('modalTitulo').textContent = entrega.titulo;
    document.getElementById('modalInvestimento').textContent = entrega.investimento;
    document.getElementById('modalBeneficiarios').textContent = entrega.beneficiarios;
    document.getElementById('modalDescricao').textContent = entrega.descricao;
    document.getElementById('modalPercentual').textContent = entrega.percentual + '%';
    
    const statusEl = document.getElementById('modalStatus');
    statusEl.textContent = formatarStatus(entrega.status);
    statusEl.className = 'info-value status ' + entrega.status;
    
    const progressoEl = document.getElementById('modalProgresso');
    progressoEl.style.width = '0%';
    setTimeout(() => {
        progressoEl.style.width = entrega.percentual + '%';
    }, 100);
    
    // Carregar galeria
    carregarGaleria(entrega.imagens);
    
    // Exibir modal
    modal.classList.add('active');
}

// ===================================
// Fechar modal
// ===================================
function fecharModal() {
    const modal = document.getElementById('modalEntrega');
    modal.classList.remove('active');
    entregaAtiva = null;
    imagemAtiva = 0;
}

// ===================================
// Carregar galeria de imagens
// ===================================
function carregarGaleria(imagens) {
    const imagemPrincipal = document.getElementById('imagemPrincipal');
    const thumbnailsContainer = document.getElementById('thumbnails');
    
    imagemPrincipal.src = imagens[0];
    thumbnailsContainer.innerHTML = '';
    
    imagens.forEach((imagem, index) => {
        const thumb = document.createElement('img');
        thumb.src = imagem;
        thumb.className = 'thumbnail' + (index === 0 ? ' active' : '');
        thumb.addEventListener('click', () => {
            imagemAtiva = index;
            atualizarImagemPrincipal();
        });
        thumbnailsContainer.appendChild(thumb);
    });
}

// ===================================
// Navegação de imagens
// ===================================
function imagemAnterior() {
    if (!entregaAtiva) return;
    
    imagemAtiva--;
    if (imagemAtiva < 0) {
        imagemAtiva = entregaAtiva.imagens.length - 1;
    }
    atualizarImagemPrincipal();
}

function proximaImagem() {
    if (!entregaAtiva) return;
    
    imagemAtiva++;
    if (imagemAtiva >= entregaAtiva.imagens.length) {
        imagemAtiva = 0;
    }
    atualizarImagemPrincipal();
}

function atualizarImagemPrincipal() {
    const imagemPrincipal = document.getElementById('imagemPrincipal');
    const thumbnails = document.querySelectorAll('.thumbnail');
    
    imagemPrincipal.src = entregaAtiva.imagens[imagemAtiva];
    
    thumbnails.forEach((thumb, index) => {
        thumb.classList.toggle('active', index === imagemAtiva);
    });
}

// ===================================
// Utilitários
// ===================================
function formatarStatus(status) {
    const statusMap = {
        'concluido': 'Concluído',
        'em-andamento': 'Em Andamento',
        'planejado': 'Planejado'
    };
    return statusMap[status] || status;
}
