// =====================================================
// MY PLACEMENT TRACKER
// FINAL COMPLETION-BASED VERSION
// Start Date: 28 July 2026
// =====================================================

const START_DATE = new Date(2026, 6, 28);


// =====================================================
// 1. TECHNICAL ROADMAP
// =====================================================

const technicalRoadmap = [

    {
        phase: "Python Fundamentals",
        icon: "🐍",
        description: "Build a strong programming foundation",
        topics: [
            "Python Introduction & Setup",
            "Print Statements & Basic Syntax",
            "Variables & Data Types",
            "Input, Output & Type Conversion",
            "Operators",
            "if, elif & else",
            "Conditional Practice Problems",
            "for Loops",
            "while Loops",
            "Loop Practice Problems",
            "Strings Basics",
            "String Methods",
            "String Practice Problems",
            "Lists",
            "List Methods",
            "Tuples",
            "Sets",
            "Dictionaries",
            "Dictionary Practice",
            "Functions",
            "Function Arguments",
            "Lambda Functions",
            "Modules & Packages",
            "File Handling",
            "Exception Handling",
            "Classes & Objects",
            "Constructors",
            "Inheritance",
            "Polymorphism",
            "Encapsulation",
            "Python OOP Practice",
            "Python Mini Project",
            "Python Revision",
            "Python Practice Test"
        ]
    },

    {
        phase: "DSA with Python",
        icon: "🧩",
        description: "Prepare problem solving for coding rounds",
        topics: [
            "DSA Introduction & Complexity",
            "Big O Notation",
            "Arrays Basics",
            "Array Problems 1",
            "Array Problems 2",
            "Strings in DSA",
            "String Problems",
            "Linear Search",
            "Binary Search",
            "Searching Practice",
            "Bubble Sort",
            "Selection Sort",
            "Insertion Sort",
            "Sorting Practice",
            "Recursion Basics",
            "Recursion Problems",
            "Stack",
            "Stack Problems",
            "Queue",
            "Queue Problems",
            "Linked List Basics",
            "Linked List Operations",
            "Linked List Problems",
            "Hashing Basics",
            "Hashing Problems",
            "Two Pointer Technique",
            "Sliding Window Basics",
            "Trees Introduction",
            "Binary Trees",
            "Tree Traversal",
            "Binary Search Tree Basics",
            "Heap Basics",
            "Graph Introduction",
            "BFS",
            "DFS",
            "Dynamic Programming Introduction",
            "Easy DP Problems",
            "DSA Revision",
            "Coding Practice Test"
        ]
    },

    {
        phase: "SQL & DBMS",
        icon: "🗄️",
        description: "Prepare databases for development and interviews",
        topics: [
            "Database & DBMS Introduction",
            "Relational Database Concepts",
            "SQL Setup",
            "CREATE, DROP & ALTER",
            "INSERT, UPDATE & DELETE",
            "SELECT Statement",
            "WHERE Clause",
            "ORDER BY",
            "GROUP BY",
            "HAVING",
            "Aggregate Functions",
            "SQL Functions",
            "Primary & Foreign Keys",
            "Joins Introduction",
            "INNER JOIN",
            "LEFT & RIGHT JOIN",
            "Subqueries",
            "Views",
            "Indexes",
            "Constraints",
            "Normalization - 1NF & 2NF",
            "Normalization - 3NF",
            "Transactions & ACID Properties",
            "DBMS Interview Questions",
            "SQL Practice Problems",
            "SQL Mini Project"
        ]
    },

    {
        phase: "HTML & CSS",
        icon: "🌐",
        description: "Build your frontend foundation",
        topics: [
            "HTML Introduction",
            "HTML Structure & Tags",
            "Headings, Paragraphs & Links",
            "Images & Lists",
            "Tables",
            "Forms",
            "Semantic HTML",
            "HTML Mini Page",
            "CSS Introduction",
            "CSS Selectors",
            "Colors & Backgrounds",
            "Box Model",
            "Margin & Padding",
            "Display Property",
            "Flexbox",
            "CSS Grid",
            "Positioning",
            "Responsive Design",
            "Media Queries",
            "Website Layout Practice",
            "Responsive Landing Page"
        ]
    },

    {
        phase: "JavaScript",
        icon: "⚡",
        description: "Make your websites interactive",
        topics: [
            "JavaScript Introduction",
            "Variables",
            "Data Types",
            "Operators",
            "Conditions",
            "Loops",
            "Functions",
            "Arrays",
            "Array Methods",
            "Objects",
            "DOM Introduction",
            "DOM Selection",
            "Changing HTML & CSS",
            "Events",
            "Forms & Validation",
            "Local Storage",
            "JSON",
            "Promises Basics",
            "Async & Await",
            "Fetch API",
            "JavaScript Mini Project",
            "JavaScript Revision"
        ]
    },

    {
        phase: "Python Backend",
        icon: "⚙️",
        description: "Learn backend development using Python",
        topics: [
            "Backend Development Introduction",
            "Flask Introduction",
            "Flask Setup",
            "Routes",
            "Templates",
            "Forms",
            "GET & POST",
            "Database Connection",
            "CRUD Operations",
            "User Registration",
            "Login System",
            "Sessions",
            "REST API Introduction",
            "Build a Simple API",
            "Frontend + Backend Connection",
            "Backend Practice",
            "Mini Full Stack Application"
        ]
    },

    {
        phase: "Full Stack Project",
        icon: "🚀",
        description: "Build a complete project for your resume",
        topics: [
            "Choose Project Problem",
            "Write Project Requirements",
            "Plan the UI",
            "Design the Database",
            "Create Frontend",
            "Create Backend",
            "Connect Database",
            "Add Authentication",
            "Build CRUD Features",
            "Build Dashboard",
            "Add Validation",
            "Make Website Responsive",
            "Testing",
            "Fix Bugs",
            "Project Documentation",
            "Deploy Project",
            "Prepare Project Explanation"
        ]
    },

    {
        phase: "Git & GitHub",
        icon: "📦",
        description: "Manage and showcase your code",
        topics: [
            "Git Introduction",
            "Install & Configure Git",
            "git init, add & commit",
            "Create GitHub Repository",
            "Push Project to GitHub",
            "Branches Basics",
            "Write a Good README",
            "Improve GitHub Profile"
        ]
    },

    {
        phase: "Placement Preparation",
        icon: "🎯",
        description: "Prepare for company recruitment rounds",
        topics: [
            "Build ATS-Friendly Resume",
            "Improve LinkedIn Profile",
            "Improve GitHub Profile",
            "Python Interview Questions",
            "OOP Interview Questions",
            "DBMS Interview Questions",
            "SQL Interview Questions",
            "HTML & CSS Interview Questions",
            "JavaScript Interview Questions",
            "DSA Easy Coding Test",
            "DSA Mock Coding Round",
            "HR Interview Questions",
            "Technical Mock Interview",
            "Group Discussion Practice",
            "Explain Main Project",
            "Company Test Practice 1",
            "Company Test Practice 2",
            "Complete Mock Placement Test",
            "Resume Final Review",
            "Placement Ready Review"
        ]
    }

];


// =====================================================
// 2. APTITUDE + REASONING ROADMAP
// =====================================================

const aptitudeTopics = [

    "Number System Basics",
    "Number System Problems",
    "Percentages Basics",
    "Percentage Problems",
    "Ratio & Proportion",
    "Ratio Problems",
    "Averages",
    "Average Problems",
    "Profit & Loss",
    "Profit & Loss Problems",
    "Simple Interest",
    "Compound Interest",
    "Time & Work",
    "Time & Work Problems",
    "Pipes & Cisterns",
    "Time, Speed & Distance",
    "Train Problems",
    "Boats & Streams",
    "Mixtures & Allegations",
    "Permutation & Combination",
    "Probability Basics",
    "Data Interpretation",
    "Number Series",
    "Letter Series",
    "Coding-Decoding",
    "Blood Relations",
    "Direction Sense",
    "Syllogism",
    "Seating Arrangement",
    "Logical Sequence",
    "Statement & Conclusion",
    "Data Sufficiency",
    "Aptitude Mixed Test",
    "Reasoning Mixed Test"

];


// =====================================================
// 3. COMMUNICATION + SOFT SKILLS
// =====================================================

const communicationTopics = [

    "60-Second Self Introduction",
    "Read English Aloud for 15 Minutes",
    "Vocabulary & Sentence Formation",
    "Tell Me About Yourself",
    "Speak for 2 Minutes on Any Topic",
    "Strengths & Weaknesses",
    "Short-Term & Long-Term Goals",
    "Why Should We Hire You?",
    "Why Do You Want This Job?",
    "Explain Your College Project",
    "English Pronunciation Practice",
    "Professional Body Language",
    "Listening Practice",
    "Professional Email Writing",
    "Group Discussion Basics",
    "Group Discussion Practice",
    "HR Interview Practice",
    "Technical Explanation Practice",
    "Speak About Your Skills",
    "Speak About Your Achievements",
    "Describe a Challenge You Faced",
    "Leadership Question Practice",
    "Teamwork Question Practice",
    "Mock HR Interview"

];


// =====================================================
// 4. CREATE ONE COMPLETE TECHNICAL LIST
// =====================================================

const allTechnicalTopics = [];

technicalRoadmap.forEach((phase, phaseIndex) => {

    phase.topics.forEach((topic, topicIndex) => {

        allTechnicalTopics.push({

            topic: topic,

            phase: phase.phase,

            icon: phase.icon,

            description: phase.description,

            phaseIndex: phaseIndex,

            topicIndex: topicIndex

        });

    });

});


// =====================================================
// 5. DATE FUNCTIONS
// =====================================================

function getDateKey(date) {

    const year = date.getFullYear();

    const month =
        String(date.getMonth() + 1)
            .padStart(2, "0");

    const day =
        String(date.getDate())
            .padStart(2, "0");

    return `${year}-${month}-${day}`;
}


function dateDifference(start, end) {

    const first =
        new Date(
            start.getFullYear(),
            start.getMonth(),
            start.getDate()
        );

    const second =
        new Date(
            end.getFullYear(),
            end.getMonth(),
            end.getDate()
        );

    return Math.max(
        0,
        Math.floor(
            (second - first) /
            (1000 * 60 * 60 * 24)
        )
    );

}


const today = new Date();

const dateKey = getDateKey(today);


// =====================================================
// 6. DISPLAY TODAY'S DATE
// =====================================================

document.getElementById("todayDate").innerText =

    today.toLocaleDateString(
        "en-IN",
        {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        }
    );


document.getElementById("roadmapDay").innerText =

    `Placement Journey • Day ${
        dateDifference(
            START_DATE,
            today
        ) + 1
    }`;


// =====================================================
// 7. PROGRESS LEVELS
//
// These values decide which topic is CURRENT.
// A topic moves only after you complete it.
// =====================================================

function getTechnicalLevel() {

    return Number(
        localStorage.getItem(
            "technicalLevel"
        ) || 0
    );

}


function getAptitudeLevel() {

    return Number(
        localStorage.getItem(
            "aptitudeLevel"
        ) || 0
    );

}


function getCommunicationLevel() {

    return Number(
        localStorage.getItem(
            "communicationLevel"
        ) || 0
    );

}


// =====================================================
// 8. TODAY'S PLAN
// =====================================================

function getTodayPlan() {

    // Sunday = revision day
    if (today.getDay() === 0) {

        return {

            technical:
                "Weekly Technical Revision + Practice",

            aptitude:
                "Weekly Aptitude & Reasoning Revision",

            communication:
                "Light English Speaking Practice",

            phase:
                "Weekly Revision",

            icon:
                "🔄",

            description:
                "Review what you learned during the week",

            revision:
                true
        };

    }


    const technicalLevel =
        Math.min(
            getTechnicalLevel(),
            allTechnicalTopics.length - 1
        );


    const aptitudeLevel =
        Math.min(
            getAptitudeLevel(),
            aptitudeTopics.length - 1
        );


    const communicationLevel =
        Math.min(
            getCommunicationLevel(),
            communicationTopics.length - 1
        );


    const technical =
        allTechnicalTopics[
            technicalLevel
        ];


    return {

        technical:
            technical.topic,

        aptitude:
            aptitudeTopics[
                aptitudeLevel
            ],

        communication:
            communicationTopics[
                communicationLevel
            ],

        phase:
            technical.phase,

        icon:
            technical.icon,

        description:
            technical.description,

        revision:
            false
    };

}


const todayPlan = getTodayPlan();


// =====================================================
// 9. SHOW TODAY'S PLAN
// =====================================================

document.getElementById(
    "technicalTopic"
).innerText =
    todayPlan.technical;


document.getElementById(
    "aptitudeTopic"
).innerText =
    todayPlan.aptitude;


document.getElementById(
    "communicationTopic"
).innerText =
    todayPlan.communication;


document.getElementById(
    "currentPhase"
).innerText =
    `${todayPlan.icon} ${todayPlan.phase}`;


document.getElementById(
    "phaseDescription"
).innerText =
    todayPlan.description;


// =====================================================
// 10. LOAD TODAY'S SAVED DATA
// =====================================================

function loadToday() {

    const saved =
        JSON.parse(
            localStorage.getItem(
                "placement_" + dateKey
            )
        );


    if (!saved) {
        return;
    }


    document.getElementById(
        "technical"
    ).checked =
        Boolean(saved.technical);


    document.getElementById(
        "aptitude"
    ).checked =
        Boolean(saved.aptitude);


    document.getElementById(
        "communication"
    ).checked =
        Boolean(saved.communication);

}


// =====================================================
// 11. SAVE TODAY'S PROGRESS
// =====================================================

function saveProgress() {

    const oldData =
        JSON.parse(
            localStorage.getItem(
                "placement_" + dateKey
            )
        ) || {};


    const technicalDone =
        document.getElementById(
            "technical"
        ).checked;


    const aptitudeDone =
        document.getElementById(
            "aptitude"
        ).checked;


    const communicationDone =
        document.getElementById(
            "communication"
        ).checked;


    // -----------------------------------------
    // ADVANCE TECHNICAL
    // Only once for today's topic
    // -----------------------------------------

    if (
        technicalDone &&
        !oldData.technical &&
        !todayPlan.revision
    ) {

        const current =
            getTechnicalLevel();


        if (
            current <
            allTechnicalTopics.length
        ) {

            localStorage.setItem(
                "technicalLevel",
                current + 1
            );

        }

    }


    // -----------------------------------------
    // ADVANCE APTITUDE
    // -----------------------------------------

    if (
        aptitudeDone &&
        !oldData.aptitude &&
        !todayPlan.revision
    ) {

        const current =
            getAptitudeLevel();


        if (
            current <
            aptitudeTopics.length
        ) {

            localStorage.setItem(
                "aptitudeLevel",
                current + 1
            );

        }

    }


    // -----------------------------------------
    // ADVANCE COMMUNICATION
    // -----------------------------------------

    if (
        communicationDone &&
        !oldData.communication &&
        !todayPlan.revision
    ) {

        const current =
            getCommunicationLevel();


        if (
            current <
            communicationTopics.length
        ) {

            localStorage.setItem(
                "communicationLevel",
                current + 1
            );

        }

    }


    // -----------------------------------------
    // SAVE HISTORY
    // -----------------------------------------

    const data = {

        date:
            dateKey,

        technical:
            technicalDone,

        aptitude:
            aptitudeDone,

        communication:
            communicationDone,

        technicalTopic:
            todayPlan.technical,

        aptitudeTopic:
            todayPlan.aptitude,

        communicationTopic:
            todayPlan.communication,

        phase:
            todayPlan.phase

    };


    localStorage.setItem(
        "placement_" + dateKey,
        JSON.stringify(data)
    );


    updateEverything();


    alert(
        "Progress saved! 🎉\n\nCompleted topics will move forward on your next study day."
    );

}


// =====================================================
// 12. TODAY'S PROGRESS
// =====================================================

function updateTodayProgress() {

    const tasks = [

        document.getElementById(
            "technical"
        ).checked,

        document.getElementById(
            "aptitude"
        ).checked,

        document.getElementById(
            "communication"
        ).checked

    ];


    const completed =
        tasks.filter(Boolean).length;


    const percentage =
        Math.round(
            (completed / 3) * 100
        );


    document.getElementById(
        "todayProgressBar"
    ).style.width =
        percentage + "%";


    document.getElementById(
        "todayPercentage"
    ).innerText =
        percentage + "% Completed";


    let message =
        "Start with just one task 🌱";


    if (completed === 1) {

        message =
            "Good start! One task completed 💪";

    }


    if (completed === 2) {

        message =
            "Almost there! One more 🔥";

    }


    if (completed === 3) {

        message =
            "Today's goals completed! 🎉🚀";

    }


    document.getElementById(
        "motivation"
    ).innerText =
        message;

}


// =====================================================
// 13. GET SAVED HISTORY
// =====================================================

function getRecords() {

    const records = [];


    for (
        let i = 0;
        i < localStorage.length;
        i++
    ) {

        const key =
            localStorage.key(i);


        if (
            key &&
            key.startsWith(
                "placement_"
            )
        ) {

            try {

                const data =
                    JSON.parse(
                        localStorage.getItem(
                            key
                        )
                    );


                if (
                    data &&
                    data.date
                ) {

                    records.push(data);

                }

            }

            catch (error) {

                console.log(
                    "Invalid saved record."
                );

            }

        }

    }


    records.sort(
        (a, b) =>
            a.date.localeCompare(
                b.date
            )
    );


    return records;

}


// =====================================================
// 14. ANALYTICS
// =====================================================

function updateAnalytics() {

    const records =
        getRecords();


    let totalTasksCompleted = 0;


    records.forEach(record => {

        if (record.technical) {
            totalTasksCompleted++;
        }

        if (record.aptitude) {
            totalTasksCompleted++;
        }

        if (record.communication) {
            totalTasksCompleted++;
        }

    });


    document.getElementById(
        "tasksCompleted"
    ).innerText =
        totalTasksCompleted;


    const daysStudied =
        records.filter(record =>

            record.technical ||

            record.aptitude ||

            record.communication

        ).length;


    document.getElementById(
        "daysStudied"
    ).innerText =
        daysStudied;


    // -----------------------------------------
    // Technical %
    // -----------------------------------------

    const technicalCompleted =
        Math.min(
            getTechnicalLevel(),
            allTechnicalTopics.length
        );


    const technicalPercent =
        Math.round(
            (
                technicalCompleted /
                allTechnicalTopics.length
            ) * 100
        );


    setProgress(
        "technicalPercent",
        "technicalBar",
        technicalPercent
    );


    // -----------------------------------------
    // Aptitude %
    // -----------------------------------------

    const aptitudeCompleted =
        Math.min(
            getAptitudeLevel(),
            aptitudeTopics.length
        );


    const aptitudePercent =
        Math.round(
            (
                aptitudeCompleted /
                aptitudeTopics.length
            ) * 100
        );


    setProgress(
        "aptitudePercent",
        "aptitudeBar",
        aptitudePercent
    );


    // -----------------------------------------
    // Communication %
    // -----------------------------------------

    const communicationCompleted =
        Math.min(
            getCommunicationLevel(),
            communicationTopics.length
        );


    const communicationPercent =
        Math.round(
            (
                communicationCompleted /
                communicationTopics.length
            ) * 100
        );


    setProgress(
        "communicationPercent",
        "communicationBar",
        communicationPercent
    );


    // -----------------------------------------
    // Overall Placement Journey
    // -----------------------------------------

    const totalRoadmapItems =

        allTechnicalTopics.length +

        aptitudeTopics.length +

        communicationTopics.length;


    const completedRoadmapItems =

        technicalCompleted +

        aptitudeCompleted +

        communicationCompleted;


    const readiness =
        Math.round(
            (
                completedRoadmapItems /
                totalRoadmapItems
            ) * 100
        );


    document.getElementById(
        "readinessPercentage"
    ).innerText =
        readiness + "%";


    document.getElementById(
        "readinessBar"
    ).style.width =
        readiness + "%";

}


function setProgress(
    textId,
    barId,
    value
) {

    document.getElementById(
        textId
    ).innerText =
        value + "%";


    document.getElementById(
        barId
    ).style.width =
        value + "%";

}


// =====================================================
// 15. STREAKS
// =====================================================

function calculateStreaks() {

    const records =
        getRecords();


    const completedDates =
        records

            .filter(record =>

                record.technical &&

                record.aptitude &&

                record.communication

            )

            .map(record =>
                record.date
            );


    let currentStreak = 0;

    let checkDate =
        new Date(today);


    // If today isn't complete,
    // begin checking yesterday.

    if (
        !completedDates.includes(
            dateKey
        )
    ) {

        checkDate.setDate(
            checkDate.getDate() - 1
        );

    }


    while (
        checkDate >= START_DATE
    ) {

        // Sundays do not break the streak.

        if (
            checkDate.getDay() === 0
        ) {

            checkDate.setDate(
                checkDate.getDate() - 1
            );

            continue;

        }


        const key =
            getDateKey(
                checkDate
            );


        if (
            completedDates.includes(
                key
            )
        ) {

            currentStreak++;

        }

        else {

            break;

        }


        checkDate.setDate(
            checkDate.getDate() - 1
        );

    }


    // -----------------------------------------
    // BEST STREAK
    // -----------------------------------------

    let bestStreak = 0;

    let temporaryStreak = 0;

    const cursor =
        new Date(START_DATE);


    while (
        cursor <= today
    ) {

        if (
            cursor.getDay() === 0
        ) {

            cursor.setDate(
                cursor.getDate() + 1
            );

            continue;

        }


        const key =
            getDateKey(cursor);


        if (
            completedDates.includes(
                key
            )
        ) {

            temporaryStreak++;


            bestStreak =
                Math.max(
                    bestStreak,
                    temporaryStreak
                );

        }

        else {

            temporaryStreak = 0;

        }


        cursor.setDate(
            cursor.getDate() + 1
        );

    }


    document.getElementById(
        "currentStreak"
    ).innerText =
        currentStreak;


    document.getElementById(
        "bestStreak"
    ).innerText =
        bestStreak;

}


// =====================================================
// 16. EXPAND / CLOSE TECHNICAL PHASE
// =====================================================

function toggleRoadmapPhase(element) {

    const phase =
        element.closest(
            ".roadmap-phase"
        );


    phase.classList.toggle(
        "open"
    );

}


// =====================================================
// 17. DISPLAY FULL TECHNICAL SYLLABUS
// =====================================================

function displayRoadmap() {

    const container =
        document.getElementById(
            "roadmapList"
        );


    container.innerHTML = "";


    const technicalLevel =
        getTechnicalLevel();


    let globalTopicIndex = 0;


    technicalRoadmap.forEach(
        (phase, phaseIndex) => {

            const phaseStartIndex =
                globalTopicIndex;


            const phaseEndIndex =
                phaseStartIndex +
                phase.topics.length;


            let phaseStatus = "🔒";

            let phaseClass = "";


            // Entire phase completed
            if (
                technicalLevel >=
                phaseEndIndex
            ) {

                phaseStatus = "✅";

            }

            // Current phase
            else if (
                technicalLevel >=
                phaseStartIndex &&
                technicalLevel <
                phaseEndIndex
            ) {

                phaseStatus = "📍";

                phaseClass =
                    "current-roadmap";

            }


            const phaseElement =
                document.createElement(
                    "div"
                );


            phaseElement.className =
                `roadmap-phase ${phaseClass}`;


            // Automatically open current phase
            if (
                phaseStatus === "📍"
            ) {

                phaseElement.classList.add(
                    "open"
                );

            }


            // ---------------------------------
            // HEADER
            // ---------------------------------

            const header =
                document.createElement(
                    "div"
                );


            header.className =
                "roadmap-header";


            header.onclick =
                function () {

                    toggleRoadmapPhase(
                        header
                    );

                };


            header.innerHTML = `

                <div class="roadmap-icon">

                    ${phase.icon}

                </div>


                <div class="roadmap-info">

                    <strong>
                        ${phase.phase}
                    </strong>

                    <small>
                        ${phase.topics.length}
                        learning sessions
                    </small>

                </div>


                <div class="roadmap-status">

                    ${phaseStatus}

                </div>


                <div class="roadmap-arrow">

                    ▼

                </div>

            `;


            phaseElement.appendChild(
                header
            );


            // ---------------------------------
            // TOPICS
            // ---------------------------------

            const topicsContainer =
                document.createElement(
                    "div"
                );


            topicsContainer.className =
                "roadmap-topics";


            phase.topics.forEach(
                topic => {

                    let statusIcon = "🔒";

                    let topicClass =
                        "topic-locked";


                    // Completed topic
                    if (
                        globalTopicIndex <
                        technicalLevel
                    ) {

                        statusIcon = "✅";

                        topicClass =
                            "topic-completed";

                    }

                    // Current topic
                    else if (
                        globalTopicIndex ===
                        technicalLevel
                    ) {

                        statusIcon = "📍";

                        topicClass =
                            "topic-current";

                    }


                    const topicElement =
                        document.createElement(
                            "div"
                        );


                    topicElement.className =
                        `topic-item ${topicClass}`;


                    topicElement.innerHTML = `

                        <div class="topic-status">

                            ${statusIcon}

                        </div>


                        <div>

                            ${topic}

                        </div>

                    `;


                    topicsContainer.appendChild(
                        topicElement
                    );


                    globalTopicIndex++;

                }
            );


            phaseElement.appendChild(
                topicsContainer
            );


            container.appendChild(
                phaseElement
            );

        }
    );

}


// =====================================================
// 18. GENERAL SYLLABUS TOGGLE
// =====================================================

function toggleGeneralSyllabus(
    syllabusId,
    header
) {

    const syllabus =
        document.getElementById(
            syllabusId
        );


    syllabus.classList.toggle(
        "show"
    );


    header.classList.toggle(
        "open"
    );

}


// =====================================================
// 19. APTITUDE SYLLABUS
// =====================================================

function displayAptitudeSyllabus() {

    const container =
        document.getElementById(
            "aptitudeSyllabus"
        );


    container.innerHTML = "";


    const level =
        getAptitudeLevel();


    aptitudeTopics.forEach(
        (topic, index) => {

            let icon = "🔒";

            let className =
                "general-locked";


            if (
                index < level
            ) {

                icon = "✅";

                className =
                    "general-completed";

            }


            else if (
                index === level
            ) {

                icon = "📍";

                className =
                    "general-current";

            }


            const element =
                document.createElement(
                    "div"
                );


            element.className =
                `general-topic ${className}`;


            element.innerHTML = `

                <div class="general-topic-status">

                    ${icon}

                </div>

                <div>

                    ${topic}

                </div>

            `;


            container.appendChild(
                element
            );

        }
    );

}


// =====================================================
// 20. COMMUNICATION SYLLABUS
// =====================================================

function displayCommunicationSyllabus() {

    const container =
        document.getElementById(
            "communicationSyllabus"
        );


    container.innerHTML = "";


    const level =
        getCommunicationLevel();


    communicationTopics.forEach(
        (topic, index) => {

            let icon = "🔒";

            let className =
                "general-locked";


            if (
                index < level
            ) {

                icon = "✅";

                className =
                    "general-completed";

            }


            else if (
                index === level
            ) {

                icon = "📍";

                className =
                    "general-current";

            }


            const element =
                document.createElement(
                    "div"
                );


            element.className =
                `general-topic ${className}`;


            element.innerHTML = `

                <div class="general-topic-status">

                    ${icon}

                </div>

                <div>

                    ${topic}

                </div>

            `;


            container.appendChild(
                element
            );

        }
    );

}


// =====================================================
// 21. RECENT HISTORY
// =====================================================

function displayHistory() {

    const records =
        getRecords()
            .reverse()
            .slice(0, 7);


    const container =
        document.getElementById(
            "history"
        );


    if (
        records.length === 0
    ) {

        container.innerHTML = `

            <p class="muted">

                Your study history will appear here.

            </p>

        `;

        return;

    }


    container.innerHTML = "";


    records.forEach(record => {

        const completed = [

            record.technical,

            record.aptitude,

            record.communication

        ].filter(Boolean).length;


        const percentage =
            Math.round(
                (completed / 3) *
                100
            );


        const readableDate =
            new Date(
                record.date +
                "T00:00:00"
            )
            .toLocaleDateString(
                "en-IN",
                {
                    day: "numeric",
                    month: "short"
                }
            );


        let icon = "❌";


        if (
            percentage === 100
        ) {

            icon = "✅";

        }


        else if (
            percentage > 0
        ) {

            icon = "🟡";

        }


        const element =
            document.createElement(
                "div"
            );


        element.className =
            "history-item";


        element.innerHTML = `

            <div>

                <div class="history-date">

                    ${readableDate}

                </div>

                <div class="history-topics">

                    ${record.phase || ""}

                </div>

            </div>


            <div class="history-score">

                ${icon}
                ${percentage}%

            </div>

        `;


        container.appendChild(
            element
        );

    });

}


// =====================================================
// 22. LIVE CHECKBOX PROGRESS
// =====================================================

document
    .querySelectorAll(
        'input[type="checkbox"]'
    )
    .forEach(
        checkbox => {

            checkbox.addEventListener(
                "change",
                updateTodayProgress
            );

        }
    );


// =====================================================
// 23. UPDATE EVERYTHING
// =====================================================

function updateEverything() {

    updateTodayProgress();

    updateAnalytics();

    calculateStreaks();

    displayRoadmap();

    displayAptitudeSyllabus();

    displayCommunicationSyllabus();

    displayHistory();

}


// =====================================================
// 24. START WEBSITE
// =====================================================

loadToday();

updateEverything();