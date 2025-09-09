// StartupFlow - Complete Interactive Platform
class StartupFlowApp {
    constructor() {
        this.currentRole = 'entrepreneur';
        this.posts = [];
        this.validationCount = 0;
        this.teamsFormed = 0;
        this.totalFunding = 0;
        this.currentFilter = 'all';
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadSamplePosts();
        this.updateStats();
        this.initializeCharacterCount();
        this.setupMobileMenu();
    }

    setupEventListeners() {
        // Desktop role switching
        document.getElementById('entrepreneurBtn').addEventListener('click', () => {
            this.switchRole('entrepreneur');
        });
        
        document.getElementById('investorBtn').addEventListener('click', () => {
            this.switchRole('investor');
        });

        // Mobile role switching
        document.getElementById('entrepreneurBtnMobile').addEventListener('click', () => {
            this.switchRole('entrepreneur');
        });
        
        document.getElementById('investorBtnMobile').addEventListener('click', () => {
            this.switchRole('investor');
        });

        // Post creation
        document.getElementById('postBtn').addEventListener('click', () => {
            this.createPost();
        });

        document.getElementById('validateBtn').addEventListener('click', () => {
            this.validateIdea();
        });

        document.getElementById('teamUpBtn').addEventListener('click', () => {
            this.findTeammates();
        });

        // AI Validator
        document.getElementById('aiValidatorBtn').addEventListener('click', () => {
            this.openAIValidator();
        });

        document.getElementById('aiValidatorBtnMobile').addEventListener('click', () => {
            this.openAIValidator();
        });

        document.getElementById('closeModal').addEventListener('click', () => {
            this.closeModal();
        });

        document.getElementById('sendChatBtn').addEventListener('click', () => {
            this.sendChatMessage();
        });

        // Start Tank
        document.getElementById('startTankBtn').addEventListener('click', () => {
            this.openStartTank();
        });

        document.getElementById('startTankBtnMobile').addEventListener('click', () => {
            this.openStartTank();
        });

        document.getElementById('closeStartTank').addEventListener('click', () => {
            this.closeStartTank();
        });

        document.getElementById('applyStartTank').addEventListener('click', () => {
            this.applyForStartTank();
        });

        // Filter buttons
        document.getElementById('filterAll').addEventListener('click', () => {
            this.setFilter('all');
        });

        document.getElementById('filterIdeas').addEventListener('click', () => {
            this.setFilter('ideas');
        });

        document.getElementById('filterFunding').addEventListener('click', () => {
            this.setFilter('funding');
        });

        document.getElementById('filterTeams').addEventListener('click', () => {
            this.setFilter('teams');
        });

        // Character counter
        document.getElementById('ideaInput').addEventListener('input', () => {
            this.updateCharacterCount();
        });

        // Enter key for chat
        document.getElementById('chatInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendChatMessage();
            }
        });

        // Enter key for post (Ctrl+Enter)
        document.getElementById('ideaInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && e.ctrlKey) {
                e.preventDefault();
                this.createPost();
            }
        });

        // Close modals on outside click
        document.getElementById('aiModal').addEventListener('click', (e) => {
            if (e.target.id === 'aiModal') {
                this.closeModal();
            }
        });

        document.getElementById('startTankModal').addEventListener('click', (e) => {
            if (e.target.id === 'startTankModal') {
                this.closeStartTank();
            }
        });
    }

    setupMobileMenu() {
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const mobileMenu = document.getElementById('mobileMenu');
        
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    initializeCharacterCount() {
        this.updateCharacterCount();
    }

    updateCharacterCount() {
        const input = document.getElementById('ideaInput');
        const counter = document.getElementById('charCount');
        const current = input.value.length;
        const max = 500;
        
        counter.textContent = current;
        
        if (current > max * 0.9) {
            counter.className = 'text-red-500 font-medium';
        } else if (current > max * 0.7) {
            counter.className = 'text-yellow-500 font-medium';
        } else {
            counter.className = 'text-gray-500';
        }
    }

    switchRole(role) {
        this.currentRole = role;
        
        // Update desktop buttons
        const entrepreneurBtn = document.getElementById('entrepreneurBtn');
        const investorBtn = document.getElementById('investorBtn');
        
        // Update mobile buttons
        const entrepreneurBtnMobile = document.getElementById('entrepreneurBtnMobile');
        const investorBtnMobile = document.getElementById('investorBtnMobile');
        
        if (role === 'entrepreneur') {
            entrepreneurBtn.className = 'px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 bg-blue-500 text-white';
            investorBtn.className = 'px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 text-gray-600 hover:text-blue-500';
            
            entrepreneurBtnMobile.className = 'flex-1 px-3 py-2 rounded-lg text-sm font-medium bg-blue-500 text-white';
            investorBtnMobile.className = 'flex-1 px-3 py-2 rounded-lg text-sm font-medium text-gray-600';
            
            document.getElementById('userRoleDisplay').textContent = 'Entrepreneur Mode';
            document.getElementById('ideaInput').placeholder = "What's your startup idea? Looking for co-founders?";
        } else {
            entrepreneurBtn.className = 'px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 text-gray-600 hover:text-blue-500';
            investorBtn.className = 'px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 bg-blue-500 text-white';
            
            entrepreneurBtnMobile.className = 'flex-1 px-3 py-2 rounded-lg text-sm font-medium text-gray-600';
            investorBtnMobile.className = 'flex-1 px-3 py-2 rounded-lg text-sm font-medium bg-blue-500 text-white';
            
            document.getElementById('userRoleDisplay').textContent = 'Investor Mode';
            document.getElementById('ideaInput').placeholder = "What types of startups are you looking to fund? Investment criteria?";
        }

        this.showNotification(`Switched to ${role} mode!`);
    }

    createPost() {
        const ideaInput = document.getElementById('ideaInput');
        const content = ideaInput.value.trim();
        
        if (!content) {
            this.showNotification('Please enter your idea first!', 'warning');
            return;
        }

        const post = {
            id: Date.now(),
            author: this.currentRole === 'entrepreneur' ? 'You (Entrepreneur)' : 'You (Investor)',
            role: this.currentRole,
            content: content,
            time: this.formatTime(new Date()),
            aiScore: null,
            type: 'idea',
            likes: 0,
            comments: []
        };

        this.posts.unshift(post);
        this.renderPosts();
        ideaInput.value = '';
        this.updateStats();
        this.updateCharacterCount();
        this.showNotification('Idea shared successfully!');
    }

    validateIdea() {
        const ideaInput = document.getElementById('ideaInput');
        const content = ideaInput.value.trim();
        
        if (!content) {
            this.showNotification('Please enter your idea first!', 'warning');
            return;
        }

        // Simulate AI validation with realistic delay
        this.showNotification('AI validation in progress...', 'info');
        
        setTimeout(() => {
            const score = Math.floor(Math.random() * 25) + 75; // Score between 75-100
            const categories = ['Market Size', 'Competition', 'Business Model', 'Technical', 'Team', 'Investment'];
            const strengths = categories.slice(0, Math.floor(Math.random() * 3) + 2);
            
            const post = {
                id: Date.now(),
                author: this.currentRole === 'entrepreneur' ? 'You (Entrepreneur)' : 'You (Investor)',
                role: this.currentRole,
                content: content,
                time: this.formatTime(new Date()),
                aiScore: score,
                type: 'validation',
                likes: 0,
                comments: [],
                strengths: strengths
            };

            this.posts.unshift(post);
            this.validationCount++;
            this.renderPosts();
            ideaInput.value = '';
            this.updateStats();
            this.updateCharacterCount();
            this.showNotification(`AI Validation Complete! Score: ${score}/100`);
        }, 2000);
    }

    findTeammates() {
        const ideaInput = document.getElementById('ideaInput');
        const content = ideaInput.value.trim();
        
        if (!content) {
            this.showNotification('Please describe what kind of team members you need!', 'warning');
            return;
        }

        const roles = ['CTO', 'CMO', 'Designer', 'Developer', 'Sales Lead', 'Product Manager'];
        const neededRoles = roles.slice(0, Math.floor(Math.random() * 3) + 1);

        const post = {
            id: Date.now(),
            author: this.currentRole === 'entrepreneur' ? 'You (Entrepreneur)' : 'You (Investor)',
            role: this.currentRole,
            content: content,
            time: this.formatTime(new Date()),
            aiScore: null,
            type: 'team',
            likes: 0,
            comments: [],
            neededRoles: neededRoles
        };

        this.posts.unshift(post);
        this.teamsFormed++;
        this.renderPosts();
        ideaInput.value = '';
        this.updateStats();
        this.updateCharacterCount();
        this.showNotification('Team formation request posted!');
    }

    setFilter(filter) {
        this.currentFilter = filter;
        
        // Update button states
        document.querySelectorAll('[id^="filter"]').forEach(btn => {
            btn.className = 'px-4 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-300';
        });
        
        document.getElementById('filter' + filter.charAt(0).toUpperCase() + filter.slice(1)).className = 'px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium';
        
        this.renderPosts();
    }

    openAIValidator() {
        document.getElementById('aiModal').classList.remove('hidden');
        document.getElementById('aiModal').classList.add('flex');
        this.resetChat();
    }

    closeModal() {
        document.getElementById('aiModal').classList.add('hidden');
        document.getElementById('aiModal').classList.remove('flex');
    }

    openStartTank() {
        document.getElementById('startTankModal').classList.remove('hidden');
        document.getElementById('startTankModal').classList.add('flex');
    }

    closeStartTank() {
        document.getElementById('startTankModal').classList.add('hidden');
        document.getElementById('startTankModal').classList.remove('flex');
    }

    applyForStartTank() {
        this.showNotification('Application submitted! We\'ll contact you soon.');
        this.closeStartTank();
    }

    resetChat() {
        const chatMessages = document.getElementById('chatMessages');
        chatMessages.innerHTML = `
            <div class="bg-white rounded-2xl p-4 shadow-sm animate-fade-in">
                <div class="flex items-start">
                    <div class="w-10 h-10 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center text-white mr-3">
                        <i class="fas fa-robot"></i>
                    </div>
                    <div>
                        <p class="text-gray-800 mb-3">Hi! I'm Vali, your AI startup advisor. I'll validate your idea across 6 key dimensions:</p>
                        <div class="flex flex-wrap gap-2">
                            <span class="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">📊 Market Size</span>
                            <span class="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">🚀 Competition</span>
                            <span class="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">💰 Business Model</span>
                            <span class="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm">⚙️ Technical</span>
                            <span class="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm">👥 Team</span>
                            <span class="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm">💎 Investment</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
        document.getElementById('chatInput').value = '';
    }

    sendChatMessage() {
        const chatInput = document.getElementById('chatInput');
        const message = chatInput.value.trim();
        
        if (!message) return;

        // Add user message
        this.addChatMessage(message, 'user');
        chatInput.value = '';

        // Show typing indicator
        this.showTypingIndicator();

        // Simulate AI response
        setTimeout(() => {
            this.hideTypingIndicator();
            this.generateAIResponse(message);
        }, 1500);
    }

    addChatMessage(message, sender) {
        const chatMessages = document.getElementById('chatMessages');
        const messageDiv = document.createElement('div');
        messageDiv.className = 'mb-4 animate-fade-in';
        
        if (sender === 'user') {
            messageDiv.innerHTML = `
                <div class="flex justify-end">
                    <div class="bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-2xl p-4 max-w-xs lg:max-w-md shadow-sm">
                        <p>${message}</p>
                    </div>
                </div>
            `;
        } else {
            messageDiv.innerHTML = `
                <div class="bg-white rounded-2xl p-4 shadow-sm">
                    <div class="flex items-start">
                        <div class="w-10 h-10 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center text-white mr-3">
                            <i class="fas fa-robot"></i>
                        </div>
                        <div>
                            <p class="text-gray-800">${message}</p>
                        </div>
                    </div>
                </div>
            `;
        }
        
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    showTypingIndicator() {
        const chatMessages = document.getElementById('chatMessages');
        const typingDiv = document.createElement('div');
        typingDiv.id = 'typing-indicator';
        typingDiv.className = 'mb-4 animate-fade-in';
        typingDiv.innerHTML = `
            <div class="bg-white rounded-2xl p-4 shadow-sm">
                <div class="flex items-start">
                    <div class="w-10 h-10 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center text-white mr-3">
                        <i class="fas fa-robot"></i>
                    </div>
                    <div class="flex items-center space-x-1">
                        <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0.1s"></div>
                        <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
                    </div>
                </div>
            </div>
        `;
        chatMessages.appendChild(typingDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    hideTypingIndicator() {
        const typingIndicator = document.getElementById('typing-indicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }

    generateAIResponse(userMessage) {
        const responses = [
            `Great idea! I can see strong potential in "${userMessage.substring(0, 30)}...". Market analysis shows 85/100 - there's significant demand. What's your target customer profile?`,
            `Interesting concept! For "${userMessage.substring(0, 30)}..." I score the technical feasibility at 82/100. The business model looks promising. How do you plan to acquire customers?`,
            `Excellent! Your idea about "${userMessage.substring(0, 30)}..." has strong investment potential (88/100). Key strengths: Market timing, scalability. Consider focusing on your unique value proposition.`,
            `I'm analyzing "${userMessage.substring(0, 30)}..." - Competition score: 79/100. You have good differentiation opportunities. What's your go-to-market strategy?`,
            `Outstanding concept! Overall score: 87/100. Strengths: Large market, clear problem-solution fit. Areas to develop: Team formation and funding strategy. Ready for detailed analysis?`
        ];

        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        this.addChatMessage(randomResponse, 'ai');

        // Increment validation count
        this.validationCount++;
        this.updateStats();
    }

    renderPosts() {
        const feed = document.getElementById('feed');
        let filteredPosts = this.posts;

        // Apply filter
        if (this.currentFilter !== 'all') {
            filteredPosts = this.posts.filter(post => {
                if (this.currentFilter === 'ideas') return post.type === 'idea';
                if (this.currentFilter === 'funding') return post.role === 'investor';
                if (this.currentFilter === 'teams') return post.type === 'team';
                return true;
            });
        }
        
        if (filteredPosts.length === 0) {
            feed.innerHTML = `
                <div class="text-center py-12">
                    <div class="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <i class="fas fa-lightbulb text-3xl text-gray-400"></i>
                    </div>
                    <h3 class="text-xl font-semibold text-gray-600 mb-2">No posts yet</h3>
                    <p class="text-gray-500">Be the first to share your startup idea!</p>
                </div>
            `;
            return;
        }

        feed.innerHTML = filteredPosts.map(post => this.renderPost(post)).join('');
    }

    renderPost(post) {
        const roleColor = post.role === 'entrepreneur' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800';
        const roleIcon = post.role === 'entrepreneur' ? 'fas fa-lightbulb' : 'fas fa-coins';
        
        let additionalContent = '';
        
        if (post.aiScore) {
            const scoreColor = post.aiScore >= 85 ? 'bg-green-500' : post.aiScore >= 75 ? 'bg-yellow-500' : 'bg-red-500';
            additionalContent = `
                <div class="mt-4 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl border border-green-200">
                    <div class="flex items-center justify-between mb-2">
                        <span class="font-semibold text-green-800">AI Validation Result</span>
                        <div class="${scoreColor} text-white px-3 py-1 rounded-full text-sm font-bold">${post.aiScore}/100</div>
                    </div>
                    ${post.strengths ? `
                        <div class="flex flex-wrap gap-1 mt-2">
                            ${post.strengths.map(strength => `<span class="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">${strength}</span>`).join('')}
                        </div>
                    ` : ''}
                </div>
            `;
        }
        
        if (post.neededRoles) {
            additionalContent = `
                <div class="mt-4 p-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-xl border border-orange-200">
                    <div class="font-semibold text-orange-800 mb-2">Looking for team members:</div>
                    <div class="flex flex-wrap gap-2">
                        ${post.neededRoles.map(role => `<span class="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm">${role}</span>`).join('')}
                    </div>
                </div>
            `;
        }

        return `
            <div class="bg-white rounded-2xl shadow-lg p-6 card-hover animate-slide-up">
                <div class="flex items-center justify-between mb-4">
                    <div class="flex items-center">
                        <div class="w-12 h-12 bg-gradient-to-r from-gray-400 to-gray-600 rounded-full flex items-center justify-center text-white text-xl">
                            <i class="${roleIcon}"></i>
                        </div>
                        <div class="ml-3">
                            <div class="flex items-center space-x-2">
                                <span class="font-semibold text-gray-900">${post.author}</span>
                                <span class="${roleColor} px-3 py-1 rounded-full text-xs font-medium">${post.role}</span>
                            </div>
                            <div class="text-sm text-gray-500">${post.time}</div>
                        </div>
                    </div>
                    
                    <div class="flex space-x-2">
                        <button class="text-gray-400 hover:text-red-500 transition-colors duration-200" onclick="app.likePost(${post.id})">
                            <i class="fas fa-heart"></i>
                            <span class="ml-1 text-sm">${post.likes}</span>
                        </button>
                        <button class="text-gray-400 hover:text-blue-500 transition-colors duration-200">
                            <i class="fas fa-comment"></i>
                            <span class="ml-1 text-sm">${post.comments.length}</span>
                        </button>
                        <button class="text-gray-400 hover:text-green-500 transition-colors duration-200">
                            <i class="fas fa-share"></i>
                        </button>
                    </div>
                </div>
                
                <div class="text-gray-800 text-lg leading-relaxed mb-4">${post.content}</div>
                
                ${additionalContent}
                
                <div class="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                    <div class="flex space-x-4">
                        <button class="flex items-center space-x-2 text-gray-500 hover:text-blue-500 transition-colors duration-200">
                            <i class="fas fa-thumbs-up"></i>
                            <span class="text-sm">Helpful</span>
                        </button>
                        <button class="flex items-center space-x-2 text-gray-500 hover:text-green-500 transition-colors duration-200">
                            <i class="fas fa-handshake"></i>
                            <span class="text-sm">Connect</span>
                        </button>
                    </div>
                    
                    <div class="text-sm text-gray-400">
                        ${post.type === 'validation' ? '🤖 AI Validated' : post.type === 'team' ? '👥 Team Request' : '💡 Idea'}
                    </div>
                </div>
            </div>
        `;
    }

    likePost(postId) {
        const post = this.posts.find(p => p.id === postId);
        if (post) {
            post.likes++;
            this.renderPosts();
        }
    }

    loadSamplePosts() {
        const samplePosts = [
            {
                id: 1,
                author: 'Sarah Chen (Entrepreneur)',
                role: 'entrepreneur',
                content: 'Building an AI-powered personal finance assistant that helps millennials save money automatically. Looking for a technical co-founder with ML experience!',
                time: '2 hours ago',
                aiScore: 89,
                type: 'validation',
                likes: 12,
                comments: [],
                strengths: ['Market Size', 'Business Model', 'Technical']
            },
            {
                id: 2,
                author: 'Michael Kumar (Investor)',
                role: 'investor',
                content: 'Looking to invest $250K-$500K in early-stage FinTech startups solving payment problems in emerging markets. DM me if you\'re working on something interesting!',
                time: '4 hours ago',
                aiScore: null,
                type: 'idea',
                likes: 18,
                comments: []
            },
            {
                id: 3,
                author: 'Alex Rodriguez (Entrepreneur)',
                role: 'entrepreneur',
                content: 'We\'re creating a platform to connect remote developers with startups in need of technical talent. Just got our AI validation score and looking for marketing expertise!',
                time: '1 day ago',
                aiScore: 92,
                type: 'team',
                likes: 25,
                comments: [],
                strengths: ['Market Size', 'Competition', 'Investment'],
                neededRoles: ['CMO', 'Growth Hacker']
            },
            {
                id: 4,
                author: 'Emma Watson (Investor)',
                role: 'investor',
                content: 'Excited to announce our new $50M fund focused on climate tech and sustainable startups. We\'re looking for founders solving real environmental problems.',
                time: '2 days ago',
                aiScore: null,
                type: 'idea',
                likes: 34,
                comments: []
            }
        ];

        this.posts = [...samplePosts];
        this.renderPosts();
    }

    updateStats() {
        document.getElementById('ideasCount').textContent = this.posts.length;
        document.getElementById('validationsCount').textContent = this.validationCount;
        document.getElementById('teamsCount').textContent = this.teamsFormed;
        document.getElementById('fundingCount').textContent = this.formatCurrency(this.totalFunding);
    }

    formatTime(date) {
        const now = new Date();
        const diffMs = now - date;
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMins / 60);
        const diffDays = Math.floor(diffHours / 24);

        if (diffMins < 1) return 'Just now';
        if (diffMins < 60) return `${diffMins}m ago`;
        if (diffHours < 24) return `${diffHours}h ago`;
        return `${diffDays}d ago`;
    }

    formatCurrency(amount) {
        if (amount >= 1000000) {
            return `$${(amount / 1000000).toFixed(1)}M`;
        } else if (amount >= 1000) {
            return `$${(amount / 1000).toFixed(0)}K`;
        }
        return `$${amount}`;
    }

    showNotification(message, type = 'success') {
        const notification = document.getElementById('notification');
        const notificationText = document.getElementById('notificationText');
        
        // Set colors based on type
        let bgColor = 'bg-green-500';
        let icon = 'fas fa-check-circle';
        
        if (type === 'warning') {
            bgColor = 'bg-yellow-500';
            icon = 'fas fa-exclamation-triangle';
        } else if (type === 'error') {
            bgColor = 'bg-red-500';
            icon = 'fas fa-times-circle';
        } else if (type === 'info') {
            bgColor = 'bg-blue-500';
            icon = 'fas fa-info-circle';
        }
        
        notification.className = `fixed top-4 right-4 ${bgColor} text-white px-6 py-3 rounded-xl shadow-lg transform translate-x-full transition-all duration-300 z-50`;
        notification.innerHTML = `
            <div class="flex items-center">
                <i class="${icon} mr-2"></i>
                <span>${message}</span>
            </div>
        `;
        
        // Show notification
        setTimeout(() => {
            notification.classList.remove('translate-x-full');
            notification.classList.add('translate-x-0');
        }, 100);
        
        // Hide notification
        setTimeout(() => {
            notification.classList.add('translate-x-full');
            notification.classList.remove('translate-x-0');
        }, 3000);
    }
}

// Initialize the app when page loads
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new StartupFlowApp();
});