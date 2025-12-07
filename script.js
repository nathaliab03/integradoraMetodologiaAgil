document.addEventListener('DOMContentLoaded', () => {
        const questions = [
        {
            question: "1. Qual dos pilares do Scrum exige que o processo e o trabalho sejam visíveis e claros para todos os envolvidos?",
            options: ["Adaptação", "Inspeção", "Transparência", "Autogestão"],
            answer: "Transparência"
        },
        {
            question: "2. Segundo o Manifesto Ágil, o que deve ser priorizado em detrimento de uma documentação abrangente?",
            options: ["Negociação de contratos", "Resposta a mudanças", "Software (ou produto) em funcionamento", "Processos e ferramentas"],
            answer: "Software (ou produto) em funcionamento"
        },
        {
            question: "3. No time Scrum, quem é o responsável por definir a ordem de prioridade dos itens a serem trabalhados?",
            options: ["Scrum Master", "Time de Desenvolvimento", "Product Owner", "Cliente"],
            answer: "Product Owner"     
        },
        {
            question: "4. Qual evento do Scrum possui o objetivo de inspecionar o próprio processo e criar um plano de melhoria para a próxima Sprint?",
            options: ["Daily Scrum", "Sprint Review", "Sprint Planning", "Sprint Retrospective"],
            answer: "Sprint Retrospective"
        },
        {
            question: "5. No Kanban, a sigla WIP significa Work in Progress. Qual é o principal objetivo de limitar o WIP?",
            options: ["Aumentar a quantidade de tarefas em andamento.", "Forçar o foco e garantir que as tarefas sejam finalizadas mais rapidamente.", "Diminuir o tamanho do quadro Kanban.", "Aumentar o Lead Time (tempo de entrega)."],
            answer: "Forçar o foco e garantir que as tarefas sejam finalizadas mais rapidamente."
        },
        {
            question: "6. Qual artefato do Scrum contém a lista priorizada de todas as funcionalidades desejadas para o produto?",
            options: ["Sprint Backlog", "Incremento", "Product Backlog", "Definição de Pronto (DoD)"],
            answer: "Product Backlog"
        },
        {
            question: "7. Uma das principais diferenças entre o modelo tradicional (Cascata) e o ágil é a abordagem a mudanças. No ágil, as mudanças são:",
            options: ["Evitadas a todo custo, pois atrasam o projeto.", "Aceitas apenas no início do projeto.", "Bem-vindas, mesmo em estágios avançados do desenvolvimento.", "Atrasadas até a próxima negociação de contrato."],
            answer: "Bem-vindas, mesmo em estágios avançados do desenvolvimento."
        },
        {
            question: "8. A Daily Scrum (Reunião Diária) deve ter a duração máxima de:",
            options: ["30 minutos", "1 hora", "15 minutos", "Tempo variável, dependendo do progresso"],
            answer: "15 minutos"
        },
        {
            question: "9. Quem atua como um facilitador, remove impedimentos e garante que o time siga as regras e princípios do Scrum?",
            options: ["Product Owner", "Scrum Master", "Gerente de Projetos Tradicional", "Time de Desenvolvimento"],
            answer: "Scrum Master"
        },
        {
            question: "10. O que é um MVP (Produto Mínimo Viável)?",
            options: ["O produto com todas as funcionalidades planejadas.", "O produto que não funciona, mas está bem documentado.", "A versão mais simples de um produto que pode ser entregue e usada, gerando valor e coletando feedback.", "O produto entregue no fim da última Sprint."],
            answer: "A versão mais simples de um produto que pode ser entregue e usada, gerando valor e coletando feedback."
        },
        {
            question: "11. Qual das seguintes opções é um dos 4 Valores do Manifesto Ágil?",
            options: ["Processos e ferramentas mais que indivíduos.", "Documentação abrangente mais que produto em funcionamento.", "Negociação de contratos mais que colaboração com o cliente.", "Indivíduos e interações mais que processos e ferramentas."],
            answer: "Indivíduos e interações mais que processos e ferramentas."
        },
        {
            question: "12. A principal característica do framework Kanban é a:",
            options: ["Divisão do trabalho em ciclos fixos de Sprint.", "Visualização do fluxo de trabalho e limitação do trabalho em progresso (WIP).", "Realização de uma Reunião Diária de 15 minutos.", "Definição de papéis fixos (PO, SM, Dev Team)."],
            answer: "Visualização do fluxo de trabalho e limitação do trabalho em progresso (WIP)."
        },
        {
            question: "13. Se o Product Owner desejar adicionar uma funcionalidade muito importante durante uma Sprint em andamento no Scrum, o que deve acontecer?",
            options: ["A funcionalidade é adicionada imediatamente.", "O Scrum Master aprova a mudança.", "O time discute e tenta evitar a mudança, pois o ideal é manter a Sprint fixa e adicionar a nova funcionalidade no Product Backlog para a próxima Sprint.", "A Sprint é cancelada e refeita."],
            answer: "O time discute e tenta evitar a mudança, pois o ideal é manter a Sprint fixa e adicionar a nova funcionalidade no Product Backlog para a próxima Sprint."
        },
        {
            question: "14. O time de desenvolvimento é considerado um time 'multifuncional' (*cross-functional*) porque:",
            options: ["Cada membro tem uma função diferente (Ex: Analista, Programador, Testador).", "Trabalha em vários projetos ao mesmo tempo.", "Possui todas as habilidades necessárias para transformar o Sprint Backlog em um Incremento (produto pronto) a cada Sprint.", "Depende de equipes externas para a maioria do trabalho."],
            answer: "Possui todas as habilidades necessárias para transformar o Sprint Backlog em um Incremento (produto pronto) a cada Sprint."
        },
        {
            question: "15. Em um projeto ágil, o cliente ou usuário deve ser envolvido:",
            options: ["Apenas no planejamento inicial.", "Somente no final para aceitar o produto.", "Continuamente, desde o início, para fornecer feedback e garantir que o produto atenda às suas necessidades.", "Apenas se houver problemas graves."],
            answer: "Continuamente, desde o início, para fornecer feedback e garantir que o produto atenda às suas necessidades."
        }
    ];

    const quizForm = document.getElementById('quiz-form');
    const submitButton = document.getElementById('submit-quiz');
    const resultDiv = document.getElementById('quiz-result');

                function renderQuiz() {
        questions.forEach((q, index) => {
            const questionBlock = document.createElement('div');
            questionBlock.classList.add('question-block');
            questionBlock.innerHTML = `<p>${q.question}</p>`;

            q.options.forEach((option, optionIndex) => {
                const optionId = `q${index}-opt${optionIndex}`;
                
                const label = document.createElement('label');
                label.classList.add('option-label');
                label.setAttribute('for', optionId);

                const input = document.createElement('input');
                input.type = 'radio';
                input.name = `question-${index}`;
                input.value = option;
                input.id = optionId;
                
                label.appendChild(input);
                label.appendChild(document.createTextNode(` ${option}`));
                questionBlock.appendChild(label);
            });

            quizForm.appendChild(questionBlock);
        });
    }

    function checkQuiz(event) {
        event.preventDefault();
        
        let score = 0;
        const totalQuestions = questions.length;
        
        questions.forEach((q, index) => {
            const selectedOption = document.querySelector(`input[name="question-${index}"]:checked`);
            const questionBlock = document.querySelector(`.question-block:nth-child(${index + 1})`);
            
            questionBlock.querySelectorAll('.option-label').forEach(label => {
                label.classList.remove('correct-feedback', 'incorrect-feedback');
            });

            if (selectedOption) {
                if (selectedOption.value === q.answer) {
                    score++;
                    document.querySelector(`label[for="${selectedOption.id}"]`).classList.add('correct-feedback');
                } else {
                    document.querySelector(`label[for="${selectedOption.id}"]`).classList.add('incorrect-feedback');
                                        const correctLabel = Array.from(questionBlock.querySelectorAll('.option-label')).find(label => {
                        return label.textContent.trim() === q.answer;
                    });
                    if (correctLabel) {
                         correctLabel.classList.add('correct-feedback');
                    }
                }
            } else {
                                 const correctLabel = Array.from(questionBlock.querySelectorAll('.option-label')).find(label => {
                    return label.textContent.trim() === q.answer;
                });
                if (correctLabel) {
                     correctLabel.classList.add('correct-feedback');
                }
            }
        });

                resultDiv.style.display = 'block';
        resultDiv.innerHTML = `
            <h3>Resultado Final</h3>
            <p>Você acertou **${score}** de **${totalQuestions}** questões.</p>
            <p>${score >= totalQuestions * 0.7 ? '🎉 Parabéns! Ótimo conhecimento ágil!' : '📚 Continue estudando e revise os conceitos, especialmente onde errou.'}</p>
        `;
    }

                renderQuiz();
    submitButton.addEventListener('click', checkQuiz);
});