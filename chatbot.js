// Variables globales del chatbot
let chatbotElements = {};
let conversationState = {
    step: 0,
    service: '',
    userInfo: {},
    questions: []
};

const serviceQuestions = {
    automatizacion: [
        '¿Qué procesos repetitivos consume más tiempo en su empresa?',
        '¿Cuántas horas semanales estima que su equipo dedica a tareas manuales?',
        '¿Cuál es el tamaño aproximado de su empresa? (empleados)'
    ],
    consultoria: [
        '¿Qué tipo de auditoría necesita? (Fiscal, Financiera, Operativa)',
        '¿Ha tenido problemas de cumplimiento normativo recientemente?',
        '¿En qué sector opera su empresa?'
    ],
    innovacion: [
        '¿Tiene algún proyecto de I+D+i en mente o en desarrollo?',
        '¿Ha aplicado antes a incentivos tributarios por innovación?',
        '¿Qué tipo de innovación busca implementar?'
    ],
    capacitacion: [
        '¿Cuántas personas necesitan capacitación en IA?',
        '¿Qué nivel de conocimiento tienen actualmente en IA?',
        '¿Prefieren capacitación presencial o virtual?'
    ]
};

// Función global para seleccionar opciones
function selectOption(option) {
    conversationState.service = option;
    conversationState.step = 1;
    
    const serviceNames = {
        automatizacion: 'Automatización Inteligente',
        consultoria: 'Consultoría y Auditoría con IA',
        innovacion: 'Gestión de Proyectos I+D+i',
        capacitacion: 'Capacitaciones en IA',
        otro: 'Consulta general'
    };

    addMessage(serviceNames[option], true);
    
    const typing = showTyping();
    setTimeout(() => {
        removeTyping(typing);
        
        if (option === 'otro') {
            addMessage('Perfecto, cuéntame más sobre tu consulta y te ayudaré a encontrar la mejor solución.');
            enableInput();
        } else {
            addMessage(`Excelente elección. ${serviceNames[option]} puede transformar tu empresa. Te haré algunas preguntas para personalizar nuestra propuesta.`);
            setTimeout(() => askNextQuestion(), 1000);
        }
    }, 1500);
}

// Chatbot functionality
function initChatbot() {
    chatbotElements = {
        toggle: document.getElementById('chatbotToggle'),
        window: document.getElementById('chatbotWindow'),
        messages: document.getElementById('chatbotMessages'),
        input: document.getElementById('chatbotInput'),
        send: document.getElementById('chatbotSend')
    };

    chatbotElements.toggle.addEventListener('click', () => {
        chatbotElements.window.classList.toggle('active');
    });

    chatbotElements.input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });

    chatbotElements.send.addEventListener('click', sendMessage);
}

function addMessage(text, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user' : 'bot'}`;
    messageDiv.innerHTML = text;
    chatbotElements.messages.appendChild(messageDiv);
    chatbotElements.messages.scrollTop = chatbotElements.messages.scrollHeight;
}

function showTyping() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'typing-indicator';
    typingDiv.innerHTML = `
        <span>Escribiendo</span>
        <div class="typing-dots">
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
        </div>
    `;
    chatbotElements.messages.appendChild(typingDiv);
    chatbotElements.messages.scrollTop = chatbotElements.messages.scrollHeight;
    return typingDiv;
}

function removeTyping(typingElement) {
    if (typingElement && typingElement.parentNode) {
        typingElement.parentNode.removeChild(typingElement);
    }
}

function askNextQuestion() {
    const questions = serviceQuestions[conversationState.service];
    const currentQuestionIndex = conversationState.step - 1;
    
    if (currentQuestionIndex < questions.length) {
        const typing = showTyping();
        setTimeout(() => {
            removeTyping(typing);
            addMessage(questions[currentQuestionIndex]);
            enableInput();
        }, 1000);
    } else {
        redirectToWhatsApp();
    }
}

function sendMessage() {
    const message = chatbotElements.input.value.trim();
    if (!message) return;

    addMessage(message, true);
    conversationState.questions.push(message);
    chatbotElements.input.value = '';
    disableInput();

    const typing = showTyping();
    setTimeout(() => {
        removeTyping(typing);
        
        if (conversationState.service && conversationState.step <= serviceQuestions[conversationState.service].length) {
            conversationState.step++;
            
            if (conversationState.step <= serviceQuestions[conversationState.service].length) {
                addMessage('Perfecto, gracias por la información.');
                setTimeout(() => askNextQuestion(), 1000);
            } else {
                redirectToWhatsApp();
            }
        } else {
            addMessage('Gracias por tu consulta. Te conectaré con nuestro equipo especializado para brindarte la mejor atención personalizada.');
            setTimeout(() => redirectToWhatsApp(), 2000);
        }
    }, 1500);
}

function redirectToWhatsApp() {
    const typing = showTyping();
    setTimeout(() => {
        removeTyping(typing);
        
        const serviceNames = {
            automatizacion: 'Automatización Inteligente',
            consultoria: 'Consultoría y Auditoría con IA',
            innovacion: 'Gestión de Proyectos I+D+i',
            capacitacion: 'Capacitaciones en IA',
            otro: 'Consulta general'
        };

        let whatsappMessage = `Hola, vengo del sitio web de ICSAE.\n\n`;
        whatsappMessage += `Estoy interesado en: ${serviceNames[conversationState.service] || 'Consulta general'}\n\n`;
        
        if (conversationState.questions.length > 0) {
            whatsappMessage += `Información adicional:\n`;
            conversationState.questions.forEach((answer, index) => {
                whatsappMessage += `${index + 1}. ${answer}\n`;
            });
        }
        
        whatsappMessage += `\nMe gustaría recibir más información y una propuesta personalizada.`;

        const phoneNumber = '573105700049';
        const encodedMessage = encodeURIComponent(whatsappMessage);
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

        addMessage(`¡Perfecto! He recopilado toda la información necesaria. Te voy a conectar directamente con nuestro equipo especializado vía WhatsApp para brindarte una atención personalizada y una propuesta a medida.`);
        
        setTimeout(() => {
            const whatsappBtn = document.createElement('button');
            whatsappBtn.className = 'option-btn';
            whatsappBtn.style.background = 'linear-gradient(135deg, #25d366, #128c7e)';
            whatsappBtn.style.color = 'white';
            whatsappBtn.style.border = 'none';
            whatsappBtn.innerHTML = '📱 Continuar en WhatsApp';
            whatsappBtn.onclick = () => {
                window.open(whatsappUrl, '_blank');
            };
            
            const lastMessage = chatbotElements.messages.lastElementChild;
            lastMessage.appendChild(whatsappBtn);
        }, 1000);
    }, 2000);
}

function enableInput() {
    chatbotElements.input.disabled = false;
    chatbotElements.send.disabled = false;
    chatbotElements.input.focus();
}

function disableInput() {
    chatbotElements.input.disabled = true;
    chatbotElements.send.disabled = true;
}

// Inicializar chatbot cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    initChatbot();
});