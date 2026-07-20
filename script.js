<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sistema de Consulta Médica - MedVibe</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap" rel="stylesheet">
    
    <style>
        /* ==========================================================================
           ESTILOS CSS3 - DESIGN ROXO CLARO COM DETALHES VIBRANTES (FLEXBOX)
           ========================================================================== */
        
        :root {
            --bg-principal: #f3e8ff;
            --bg-card: #ffffff;
            --cor-primaria: #7e22ce;
            --cor-secundaria: #a855f7;
            --cor-destaque: #d946ef;
            --cor-hover: #c026d3;
            --texto-escuro: #3b0764;
            --texto-suave: #6b21a8;
            --borda-suave: #e9d5ff;
            --sombra: 0 10px 25px -5px rgba(126, 34, 206, 0.15);
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Poppins', sans-serif;
        }

        body {
            background-color: var(--bg-principal);
            color: var(--texto-escuro);
            min-height: 100vh;
            display: flex;
            flex-direction: column;
        }

        header {
            background: linear-gradient(135deg, var(--cor-primaria), var(--cor-destaque));
            color: white;
            padding: 2rem 1rem;
            text-align: center;
            box-shadow: var(--sombra);
        }

        header h1 {
            font-size: 2.2rem;
            font-weight: 700;
            margin-bottom: 0.5rem;
        }

        header p {
            font-size: 1.1rem;
            opacity: 0.95;
            font-weight: 300;
        }

        main.container {
            max-width: 1200px;
            width: 90%;
            margin: 2rem auto;
            display: flex;
            flex-direction: column;
            gap: 2.5rem;
            flex: 1;
        }

        .grid-topo {
            display: flex;
            flex-wrap: wrap;
            gap: 2rem;
        }

        .card {
            background-color: var(--bg-card);
            border-radius: 16px;
            padding: 2rem;
            flex: 1;
            min-width: 300px;
            box-shadow: var(--sombra);
            border: 2px solid var(--borda-suave);
        }

        .card h2 {
            color: var(--cor-primaria);
            font-size: 1.4rem;
            margin-bottom: 1.5rem;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            border-bottom: 3px solid var(--cor-destaque);
            padding-bottom: 0.5rem;
        }

        form {
            display: flex;
            flex-direction: column;
            gap: 1.2rem;
        }

        .campo {
            display: flex;
            flex-direction: column;
            gap: 0.4rem;
        }

        .campo label {
            font-weight: 600;
            font-size: 0.9rem;
            color: var(--texto-suave);
        }

        .campo input, .campo select {
            padding: 0.8rem 1rem;
            border: 2px solid var(--borda-suave);
            border-radius: 10px;
            font-size: 1rem;
            outline: none;
            transition: all 0.3s ease;
            background-color: #faf5ff;
        }

        .campo input:focus, .campo select:focus {
            border-color: var(--cor-destaque);
            box-shadow: 0 0 0 4px rgba(217, 70, 239, 0.2);
            background-color: #ffffff;
        }

        .btn-vibrante {
            background: linear-gradient(90deg, var(--cor-primaria), var(--cor-destaque));
            color: white;
            border: none;
            padding: 0.9rem 1.5rem;
            font-size: 1rem;
            font-weight: 600;
            border-radius: 10px;
            cursor: pointer;
            transition: transform 0.2s, box-shadow 0.2s;
            box-shadow: 0 4px 15px rgba(217, 70, 239, 0.4);
        }

        .btn-vibrante:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(217, 70, 239, 0.6);
        }

        .painel-metricas {
            display: flex;
            flex-wrap: wrap;
            gap: 1rem;
            margin-top: 1rem;
        }

        .metrica-box {
            flex: 1;
            min-width: 130px;
            background: linear-gradient(135deg, #f3e8ff, #fae8ff);
            border: 1px solid var(--borda-suave);
            border-radius: 12px;
            padding: 1.2rem;
            text-align: center;
        }

        .metrica-valor {
            font-size: 2rem;
            font-weight: 700;
            color: var(--cor-destaque);
        }

        .metrica-rotulo {
            font-size: 0.85rem;
            color: var(--texto-suave);
            font-weight: 600;
        }

        .bar-busca {
            display: flex;
            gap: 1rem;
            margin-bottom: 1.5rem;
            flex-wrap: wrap;
        }

        .bar-busca input {
            flex: 1;
            min-width: 200px;
            padding: 0.8rem 1rem;
            border: 2px solid var(--borda-suave);
            border-radius: 10px;
            outline: none;
        }

        .lista-consultas {
            display: flex;
            flex-direction: column;
            gap: 1rem;
        }

        .item-consulta {
            background-color: #ffffff;
            border-left: 6px solid var(--cor-destaque);
            border-radius: 10px;
            padding: 1.2rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 1rem;
            box-shadow: 0 4px 10px rgba(0,0,0,0.03);
            border: 1px solid var(--borda-suave);
            border-left: 6px solid var(--cor-destaque);
        }

        .info-paciente h3 {
            color: var(--cor-primaria);
            font-size: 1.1rem;
        }

        .badge-especialidade {
            background-color: #fae8ff;
            color: var(--cor-destaque);
            padding: 0.3rem 0.8rem;
            border-radius: 20px;
            font-size: 0.8rem;
            font-weight: 600;
            border: 1px solid #f0abfc;
        }

        .btn-deletar {
            background-color: #ef4444;
            color: white;
            border: none;
            padding: 0.5rem 0.9rem;
            border-radius: 8px;
            cursor: pointer;
            font-weight: 600;
        }

        .sem-consultas {
            text-align: center;
            color: #94a3b8;
            padding: 2rem;
            font-style: italic;
        }

        footer {
            background-color: var(--texto-escuro);
            color: #e9d5ff;
            text-align: center;
            padding: 1.5rem;
            margin-top: auto;
            font-size: 0.9rem;
        }
    </style>
</head>
<body>

    <header>
        <h1>MedVibe | Consultas Médicas</h1>
        <p>Sistema Inteligente de Agendamento, Relatórios e Acessibilidade</p>
    </header>

    <main class="container">
        <div class="grid-topo">
            <section class="card">
                <h2>Agendar Consulta</h2>
                <form id="formAgendamento">
                    <div class="campo">
                        <label for="paciente">Nome do Paciente:</label>
                        <input type="text" id="paciente" placeholder="Ex: Ana Silva" required>
                    </div>

                    <div class="campo">
                        <label for="medico">Nome do Médico(a):</label>
                        <input type="text" id="medico" placeholder="Ex: Dr. Roberto Santos" required>
                    </div>

                    <div class="campo">
                        <label for="data">Data da Consulta:</label>
                        <input type="date" id="data" required>
                    </div>

                    <div class="campo">
                        <label for="especialidade">Especialidade Médica:</label>
                        <select id="especialidade" required>
                            <option value="" disabled selected>Selecione uma especialidade...</option>
                            <option value="Cardiologia">Cardiologia</option>
                            <option value="Dermatologia">Dermatologia</option>
                            <option value="Pediatria">Pediatria</option>
                            <option value="Ortopedia">Ortopedia</option>
                            <option value="Clínica Geral">Clínica Geral</option>
                            <option value="Neurologia">Neurologia</option>
                        </select>
                    </div>

                    <button type="submit" class="btn-vibrante">Confirmar Agendamento</button>
                </form>
            </section>

            <section class="card">
                <h2>Relatório Geral</h2>
                <p style="font-size: 0.9rem; color: #6b21a8; margin-bottom: 1rem;">Métricas atualizadas em tempo real:</p>

                <div class="painel-metricas">
                    <div class="metrica-box">
                        <div class="metrica-valor" id="totalConsultas">0</div>
                        <div class="metrica-rotulo">Total Agendado</div>
                    </div>
                    <div class="metrica-box">
                        <div class="metrica-valor" id="totalPacientes">0</div>
                        <div class="metrica-rotulo">Pacientes Únicos</div>
                    </div>
                </div>

                <div class="painel-metricas">
                    <div class="metrica-box">
                        <div class="metrica-valor" id="especialidadeTop" style="font-size: 1.1rem; line-height: 2.2rem;">-</div>
                        <div class="metrica-rotulo">Especialidade +Procurada</div>
                    </div>
                </div>
            </section>
        </div>

        <section class="card">
            <h2>Relatório de Consultas e Busca por Paciente</h2>

            <div class="bar-busca">
                <input type="text" id="campoBusca" placeholder="Digite o nome do paciente para filtrar...">
                <button type="button" id="btnLimparBusca" class="btn-vibrante" style="background: #9333ea;">Mostrar Todos</button>
            </div>

            <div id="containerLista" class="lista-consultas"></div>
        </section>
    </main>

    <footer>
        <p>&copy; 2026 MedVibe - Sistema de Agendamento Clínico. Desenvolvido com Método C.E.R.T.O.</p>
    </footer>

    <div vw class="enabled">
        <div vw-access-button class="active"></div>
        <div vw-plugin-wrapper>
            <div class="vw-plugin-top-wrapper"></div>
        </div>
    </div>
    <script defer src="https://vlibras.gov.br/app/vlibras-plugin.js"></script>

    <script>
        const CHAVE_LOCAL_STORAGE = 'consultas_medvibe';

        const formAgendamento = document.getElementById('formAgendamento');
        const campoBusca = document.getElementById('campoBusca');
        const btnLimparBusca = document.getElementById('btnLimparBusca');
        const containerLista = document.getElementById('containerLista');
        const elTotalConsultas = document.getElementById('totalConsultas');
        const elTotalPacientes = document.getElementById('totalPacientes');
        const elEspecialidadeTop = document.getElementById('especialidadeTop');

        const carregarConsultasDoStorage = () => {
            const dadosSalvos = localStorage.getItem(CHAVE_LOCAL_STORAGE);
            return dadosSalvos ? JSON.parse(dadosSalvos) : [];
        };

        const salvarConsultasNoStorage = (listaDeConsultas) => {
            localStorage.setItem(CHAVE_LOCAL_STORAGE, JSON.stringify(listaDeConsultas));
        };

        const atualizarRelatorioGeral = (consultas) => {
            elTotalConsultas.textContent = consultas.length;

            const pacientesUnicos = new Set(consultas.map(c => c.paciente.trim().toLowerCase()));
            elTotalPacientes.textContent = pacientesUnicos.size;

            if (consultas.length === 0) {
                elEspecialidadeTop.textContent = '-';
                return;
            }

            const contagemEspecialidades = {};
            consultas.forEach(c => {
                contagemEspecialidades[c.especialidade] = (contagemEspecialidades[c.especialidade] || 0) + 1;
            });

            let maisProcurada = '-';
            let maiorQuantidade = 0;

            Object.keys(contagemEspecialidades).forEach(especialidade => {
                if (contagemEspecialidades[especialidade] > maiorQuantidade) {
                    maiorQuantidade = contagemEspecialidades[especialidade];
                    maisProcurada = especialidade;
                }
            });

            elEspecialidadeTop.textContent = maisProcurada;
        };

        const renderizarLista = (filtroNome = '') => {
            const todasConsultas = carregarConsultasDoStorage();
            atualizarRelatorioGeral(todasConsultas);

            const consultasFiltradas = todasConsultas.filter(c => 
                c.paciente.toLowerCase().includes(filtroNome.toLowerCase().trim())
            );

            containerLista.innerHTML = '';

            if (consultasFiltradas.length === 0) {
                containerLista.innerHTML = '<div class="sem-consultas">Nenhuma consulta encontrada.</div>';
                return;
            }

            consultasFiltradas.forEach((item, index) => {
                const cardDiv = document.createElement('div');
                cardDiv.className = 'item-consulta';

                const partesData = item.data.split('-');
                const dataFormatada = `${partesData[2]}/${partesData[1]}/${partesData[0]}`;

                cardDiv.innerHTML = `
                    <div class="info-paciente">
                        <h3>Paciente: ${item.paciente}</h3>
                        <p><strong>Médico(a):</strong> ${item.medico}</p>
                        <p><strong>Data:</strong> ${dataFormatada}</p>
                    </div>
                    <div>
                        <span class="badge-especialidade">${item.especialidade}</span>
                    </div>
                    <button class="btn-deletar" onclick="removerConsulta(${index})">Cancelar</button>
                `;

                containerLista.appendChild(cardDiv);
            });
        };

        window.removerConsulta = (indice) => {
            if (confirm('Deseja realmente cancelar esta consulta?')) {
                const consultas = carregarConsultasDoStorage();
                consultas.splice(indice, 1);
                salvarConsultasNoStorage(consultas);
                renderizarLista(campoBusca.value);
            }
        };

        formAgendamento.addEventListener('submit', (evento) => {
            evento.preventDefault();

            const paciente = document.getElementById('paciente').value.trim();
            const medico = document.getElementById('medico').value.trim();
            const data = document.getElementById('data').value;
            const especialidade = document.getElementById('especialidade').value;

            const novaConsulta = { paciente, medico, data, especialidade };
            const consultasAtuais = carregarConsultasDoStorage();
            consultasAtuais.push(novaConsulta);

            salvarConsultasNoStorage(consultasAtuais);
            formAgendamento.reset();
            renderizarLista();

            alert('Consulta agendada com sucesso!');
        });

        campoBusca.addEventListener('input', (evento) => {
            renderizarLista(evento.target.value);
        });

        btnLimparBusca.addEventListener('click', () => {
            campoBusca.value = '';
            renderizarLista();
        });

        document.addEventListener('DOMContentLoaded', () => {
            renderizarLista();
            if (window.VLibras) {
                new window.VLibras.Widget('https://vlibras.gov.br/app');
            }
        });
    </script>
</body>
</html>