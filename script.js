// Career Guidance Website - Complete JavaScript
class CareerGuideApp {
    constructor() {
        this.currentQuestion = 0;
        this.answers = {};
        this.quizData = [];
        this.careersData = [];
        this.savedResults = JSON.parse(localStorage.getItem('careerResults')) || [];
        this.init();
    }

    init() {
        this.loadData();
        this.setupEventListeners();
        this.updateNavActive();
        this.loadCareersGrid();
        this.checkSavedResults();
    }

    // Load quiz and careers data
    async loadData() {
        // Quiz Questions Data
        this.quizData = [
            {
                question: "What type of activities excite you the most?",
                options: [
                    "Solving complex problems and puzzles",
                    "Working with people and helping others",
                    "Creating art, music, or designs",
                    "Building or fixing things",
                    "Analyzing data and numbers",
                    "Teaching or explaining concepts"
                ],
                category: "interest"
            },
            {
                question: "Which school subject do you enjoy most?",
                options: [
                    "Mathematics or Science",
                    "English or History",
                    "Art or Music",
                    "Physical Education",
                    "Computer Science",
                    "Social Studies"
                ],
                category: "academic"
            },
            {
                question: "How do you prefer to work?",
                options: [
                    "Independently with minimal supervision",
                    "In a team with lots of collaboration",
                    "With creative freedom",
                    "Hands-on with tools or equipment",
                    "In a structured environment",
                    "Traveling and meeting new people"
                ],
                category: "workstyle"
            },
            {
                question: "What motivates you most at work?",
                options: [
                    "High salary and financial rewards",
                    "Making a positive impact on society",
                    "Creative expression and innovation",
                    "Job security and stability",
                    "Continuous learning and growth",
                    "Recognition and leadership roles"
                ],
                category: "motivation"
            },
            {
                question: "How do you handle pressure?",
                options: [
                    "I thrive under tight deadlines",
                    "I prefer steady, predictable work",
                    "I stay calm and solve problems logically",
                    "I motivate my team to work together",
                    "I focus on quality over speed",
                    "I adapt quickly to changes"
                ],
                category: "stress"
            },
            {
                question: "What kind of workplace appeals to you?",
                options: [
                    "Modern tech office with latest gadgets",
                    "Hospital or community service center",
                    "Art studio or creative agency",
                    "Construction site or workshop",
                    "Financial institution or research lab",
                    "School or training center"
                ],
                category: "environment"
            },
            {
                question: "How important is work-life balance to you?",
                options: [
                    "I can work long hours for great rewards",
                    "Balance is very important to me",
                    "Flexible hours work best for me",
                    "I prefer predictable schedules",
                    "I'm okay with occasional overtime",
                    "Remote work is ideal"
                ],
                category: "balance"
            },
            {
                question: "Which skill do you want to develop most?",
                options: [
                    "Coding and programming",
                    "Public speaking and communication",
                    "Design and creativity",
                    "Leadership and management",
                    "Analytical thinking",
                    "Technical hands-on skills"
                ],
                category: "skills"
            },
            {
                question: "What's your dream salary range (per year)?",
                options: [
                    "$100K+ (High earning potential)",
                    "$60K-$100K (Comfortable living)",
                    "$40K-$80K (Stable income)",
                    "$80K-$120K (Professional level)",
                    "Flexible (Passion > Money)",
                    "Not my primary concern"
                ],
                category: "salary"
            },
            {
                question: "How much education are you willing to pursue?",
                options: [
                    "Bachelor's degree or higher",
                    "Diploma/Certification (1-2 years)",
                    "High school + vocational training",
                    "Master's or PhD",
                    "Self-taught/online courses",
                    "Apprenticeship programs"
                ],
                category: "education"
            }
        ];

        // Careers Database
        this.careersData = [
            {
                id: 1,
                title: "Software Developer",
                category: "tech",
                salary: "$80K - $150K",
                description: "Build websites, apps, and software solutions. High demand with excellent growth.",
                skills: ["JavaScript", "Python", "Problem-solving", "Creativity"],
                education: "Bachelor's or Bootcamp",
                icon: "💻",
                matchScore: 0
            },
            {
                id: 2,
                title: "Doctor",
                category: "healthcare",
                salary: "$200K+",
                description: "Save lives and help people through medicine. Very rewarding but demanding.",
                skills: ["Empathy", "Science", "Problem-solving", "Communication"],
                education: "Medical School (8+ years)",
                icon: "🩺",
                matchScore: 0
            },
            {
                id: 3,
                title: "Graphic Designer",
                category: "creative",
                salary: "$50K - $90K",
                description: "Create stunning visuals for brands and products. Perfect for creative minds.",
                skills: ["Creativity", "Adobe Suite", "Attention to detail"],
                education: "Diploma/Bachelor's",
                icon: "🎨",
                matchScore: 0
            },
            {
                id: 4,
                title: "Data Analyst",
                category: "business",
                salary: "$70K - $120K",
                description: "Analyze data to help businesses make smart decisions. Growing field.",
                skills: ["Excel", "SQL", "Statistics", "Analytical thinking"],
                education: "Bachelor's",
                icon: "📊",
                matchScore: 0
            },
            {
                id: 5,
                title: "Teacher",
                category: "education",
                salary: "$45K - $75K",
                description: "Shape young minds and inspire future generations.",
                skills: ["Communication", "Patience", "Subject expertise"],
                education: "Bachelor's + Certification",
                icon: "👩‍🏫",
                matchScore: 0
            },
            {
                id: 6,
                title: "Civil Engineer",
                category: "engineering",
                salary: "$70K - $110K",
                description: "Design and build infrastructure that shapes our world.",
                skills: ["Math", "Problem-solving", "Project management"],
                education: "Bachelor's",
                icon: "🏗️",
                matchScore: 0
            },
            {
                id: 7,
                title: "Marketing Manager",
                category: "business",
                salary: "$65K - $130K",
                description: "Create campaigns that connect brands with customers.",
                skills: ["Creativity", "Communication", "Strategy"],
                education: "Bachelor's",
                icon: "📈",
                matchScore: 0
            },
            {
                id: 8,
                title: "Cybersecurity Specialist",
                category: "tech",
                salary: "$90K - $160K",
                description: "Protect organizations from cyber threats. Critical and high-paying.",
                skills: ["Problem-solving", "Technical skills", "Ethics"],
                education: "Bachelor's/Certifications",
                icon: "🔒",
                matchScore: 0
            }
        ];

        this.loadFirstQuestion();
    }

    // Navigation smooth scroll and mobile menu
    setupEventListeners() {
        // Smooth scrolling for nav links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });

        // Mobile hamburger menu
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');

        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Quiz functionality
        document.getElementById('nextBtn').addEventListener('click', () => this.nextQuestion());
        document.getElementById('prevBtn').addEventListener('click', () => this.prevQuestion());
        document.getElementById('submitBtn').addEventListener('click', () => this.submitQuiz());

        // Option selection
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('option')) {
                this.selectOption(e.target);
            }
        });

        // Career search
        document.getElementById('careerSearch').addEventListener('input', (e) => {
            this.searchCareers(e.target.value);
        });

        // Contact form
        document.querySelector('.contact-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.showSuccessMessage('Thank you! Your message has been sent.');
        });

        // Window scroll effects
        window.addEventListener('scroll', () => {
            this.updateNavActive();
            this.handleScrollAnimations();
        });
    }

    // Load first question
    loadFirstQuestion() {
        this.showQuestion(0);
    }

    // Show specific question
    showQuestion(index) {
        const questionEl = document.querySelectorAll('.question')[index];
        const optionsContainer = document.getElementById('options');
        const questionText = document.getElementById('question-text');
        const currentQuizData = this.quizData[index];

        questionText.textContent = currentQuizData.question;
        optionsContainer.innerHTML = '';

        currentQuizData.options.forEach((option, optionIndex) => {
            const optionEl = document.createElement('div');
            optionEl.className = 'option';
            optionEl.textContent = option;
            optionEl.dataset.option = optionIndex;
            optionsContainer.appendChild(optionEl);
        });

        // Update progress
        const progress = ((index + 1) / this.quizData.length) * 100;
        document.getElementById('progress').style.width = progress + '%';

        // Update buttons
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const submitBtn = document.getElementById('submitBtn');

        prevBtn.style.display = index === 0 ? 'none' : 'inline-flex';
        nextBtn.style.display = 'inline-flex';
        submitBtn.style.display = index === this.quizData.length - 1 ? 'inline-flex' : 'none';

        // Scroll to quiz
        document.getElementById('quiz').scrollIntoView({ behavior: 'smooth' });
    }

    // Select option
    selectOption(selectedOption) {
        const options = selectedOption.parentElement.querySelectorAll('.option');
        options.forEach(option => option.classList.remove('selected'));
        selectedOption.classList.add('selected');

        const questionIndex = selectedOption.closest('.question').dataset.question;
        const optionIndex = selectedOption.dataset.option;
        this.answers[questionIndex] = parseInt(optionIndex);
    }

    // Next question
    nextQuestion() {
        const currentQuestion = document.querySelector('.question.active');
        const selectedOption = currentQuestion.querySelector('.option.selected');

        if (!selectedOption && this.currentQuestion < this.quizData.length - 1) {
            alert('Please select an option before continuing!');
            return;
        }

        if (this.currentQuestion < this.quizData.length - 1) {
            this.currentQuestion++;
            this.showQuestion(this.currentQuestion);
        }
    }

    // Previous question
    prevQuestion() {
        if (this.currentQuestion > 0) {
            this.currentQuestion--;
            this.showQuestion(this.currentQuestion);
        }
    }

    // Submit quiz and calculate results
    submitQuiz() {
        if (!this.isQuizComplete()) {
            alert('Please answer all questions!');
            return;
        }

        this.calculateCareerMatches();
        this.showResults();
    }

    // Check if quiz is complete
    isQuizComplete() {
        return Object.keys(this.answers).length === this.quizData.length;
    }

    // Calculate career matches based on answers
    calculateCareerMatches() {
        const interestScores = {
            tech: 0, healthcare: 0, creative: 0, business: 0,
            education: 0, engineering: 0
        };

        // Simple scoring algorithm based on question categories
        Object.keys(this.answers).forEach(questionIndex => {
            const answer = this.answers[questionIndex];
            const question = this.quizData[questionIndex];

            // Map answers to categories (simplified scoring)
            const scoring = {
                interest: [0, 1, 2, 5, 4, 3], // tech, health, creative, eng, business, edu
                academic: [0, 5, 2, 4, 3, 1],
                workstyle: [0, 1, 2, 5, 4, 3],
                motivation: [4, 1, 2, 0, 3, 5],
                stress: [0, 1, 4, 3, 2, 5],
                environment: [0, 1, 2, 5, 4, 3],
                balance: [0, 4, 2, 1, 3, 5],
                skills: [0, 5, 2, 4, 1, 3],
                salary: [0, 4, 2, 1, 5, 3],
                education: [0, 4, 2, 1, 5, 3]
            };

            const categoryIndex = scoring[question.category][answer];
            const categories = ['tech', 'healthcare', 'creative', 'engineering', 'business', 'education'];
            interestScores[categories[categoryIndex]] += 1;
        });

        // Assign match scores to careers
        this.careersData.forEach(career => {
            const score = interestScores[career.category] * 10;
            career.matchScore = Math.min(score, 95); // Cap at 95%
        });

        // Sort by match score
        this.careersData.sort((a, b) => b.matchScore - a.matchScore);
    }

    // Show results
    showResults() {
        document.querySelector('.quiz-section').style.display = 'none';
        document.getElementById('results').style.display = 'block';

        const top3Careers = this.careersData.slice(0, 3);
        const resultsContent = document.getElementById('results-content');
        
        let resultsHTML = `
            <div class="top-careers">
                ${top3Careers.map(career => `
                    <div class="career-result" style="background: linear-gradient(135deg, ${this.getCareerGradient(career.category)}, rgba(255,255,255,0.2));">
                        <div class="career-header">
                            <span class="career-icon">${career.icon}</span>
                            <div>
                                <h3>${career.title}</h3>
                                <div class="match-score">Match Score: ${career.matchScore}%</div>
                            </div>
                        </div>
                        <div class="career-details">
                            <p>${career.description}</p>
                            <div class="career-stats">
                                <span>💰 ${career.salary}</span>
                                <span>🎓 ${career.education}</span>
                            </div>
                            <div class="skills-tags">
                                ${career.skills.map(skill => `<span>${skill}</span>`).join('')}
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;

        resultsContent.innerHTML = resultsHTML;
    }

    // Get gradient for career category
    getCareerGradient(category) {
        const gradients = {
            tech: '#6366f1, #8b5cf6',
            healthcare: '#10b981, #059669',
            creative: '#f59e0b, #d97706',
            business: '#3b82f6, #1d4ed8',
            education: '#ec4899, #be185d',
            engineering: '#f97316, #ea580c'
        };
        return gradients[category] || '#6366f1, #8b5cf6';
    }

    // Load careers grid
    loadCareersGrid() {
        const careersGrid = document.getElementById('careersGrid');
        careersGrid.innerHTML = this.careersData.map(career => `
            <div class="career-card" data-category="${career.category}">
                <div class="career-icon">${career.icon}</div>
                <h3>${career.title}</h3>
                <p>${career.description}</p>
                <div class="career-footer">
                    <span>💰 ${career.salary}</span>
                    <span>🎓 ${career.education}</span>
                </div>
            </div>
        `).join('');
    }

    // Search careers
    searchCareers(query) {
        const cards = document.querySelectorAll('.career-card');
        const lowerQuery = query.toLowerCase();

        cards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const description = card.querySelector('p').textContent.toLowerCase();
            
            if (title.includes(lowerQuery) || description.includes(lowerQuery)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }

    // Update active nav link
    updateNavActive() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');

        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    // Scroll animations
    handleScrollAnimations() {
        const cards = document.querySelectorAll('.feature-card, .career-card, .resource-card');
        cards.forEach(card => {
            const cardTop = card.getBoundingClientRect().top;
            const cardVisible = 150;

            if (cardTop < window.innerHeight - cardVisible) {
                card.classList.add('animate');
            }
        });
    }

    // Save results to localStorage
    saveResults() {
        const timestamp = new Date().toLocaleString();
        const resultData = {
            careers: this.careersData.slice(0, 3),
            timestamp: timestamp,