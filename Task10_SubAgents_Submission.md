# AI-Driven Development – 30-Day Challenge, Task 10: Claude Code Sub-Agents for Book Writing

## 1. Introduction
This submission details the creation of Claude Code Sub-Agents designed to automate the book writing process, from research to final formatting. The system is orchestrated by a main agent that sequentially invokes specialized sub-agents to achieve the overarching goal of producing a well-structured and polished book.

## 2. Folder Structure

```
.
└── agents
       ├── orchestrator
       │      ├── agent.json
       │      └── script.js
       ├── research-agent
       │      ├── agent.json
       │      └── script.js
       ├── writing-agent
       │      ├── agent.json
       │      └── script.js
       ├── editing-agent
       │      ├── agent.json
       │      └── script.js
       └── formatting-agent
              ├── agent.json
              └── script.js
```

## 3. Sub-Agents Overview

### 3.1. Names of all Sub-Agents
*   Research Sub-Agent
*   Writing Sub-Agent
*   Editing Sub-Agent
*   Formatting Sub-Agent

### 3.2. What Each Agent Does

#### Orchestrator Agent
*   **Description:** Main Orchestrator Agent responsible for coordinating the entire book writing process, from research to final formatting.
*   **Role:** Initiates the book writing process, sequentially calls each specialized sub-agent, and combines their outputs into a final book.

#### Research Sub-Agent
*   **Description:** This sub-agent specializes in gathering information, key points, facts, and ideas related to a given topic. It returns structured research content for use by other agents.
*   **Role:** Takes a book topic and optional outline, and simulates collecting relevant information, facts, and ideas.

#### Writing Sub-Agent
*   **Description:** This sub-agent takes structured research content and an outline to produce well-written, coherent, and clear chapters for the book.
*   **Role:** Receives research data, then constructs the draft content for the book, focusing on flow and clarity.

#### Editing Sub-Agent
*   **Description:** This sub-agent refines written content by fixing grammar, improving clarity, removing repetition, and ensuring a polished output.
*   **Role:** Takes the draft content, performs simulated grammar checks, improves clarity, removes repetitive phrases, and generally polishes the text.

#### Formatting Sub-Agent
*   **Description:** This sub-agent takes the edited book content and applies consistent formatting, including headings, spacing, and chapter structures, to produce a publication-ready text.
*   **Role:** Receives the polished text and applies formatting (e.g., HTML tags for headings, paragraphs, and structure) to create a final, presentable book layout.

## 4. How the Orchestrator Controls Them

The Orchestrator Agent's `script.js` acts as the central control flow. It explicitly defines the sequence of operations:

1.  **Initialization:** The orchestrator starts the process with a `bookTitle` and an `outline`.
2.  **Sequential Calls:** It makes asynchronous calls to each sub-agent in a predefined order (Research -> Writing -> Editing -> Formatting).
3.  **Data Flow:** The output of one sub-agent is passed as the input to the next sub-agent, ensuring a seamless data pipeline throughout the book creation process.
4.  **Final Combination:** After all sub-agents have completed their tasks, the orchestrator gathers the final formatted content and presents it as the completed book output.

This control mechanism ensures that each phase of book writing is handled by the appropriate specialist agent, with the orchestrator managing the overall project workflow.

## 5. Workflow Explanation

The entire book writing process, orchestrated by the Main Orchestrator Agent, follows these steps:

1.  **Orchestrator Initiates:** The process begins when the Orchestrator Agent is invoked with a `bookTitle` and an optional `outline`.
2.  **Research Phase:** The Orchestrator calls the **Research Sub-Agent**, providing the `bookTitle` and `outline`. The Research Agent simulates gathering key points, facts, and ideas relevant to the topic.
3.  **Writing Phase:** Once research is complete, the Orchestrator takes the structured research output and passes it to the **Writing Sub-Agent**. The Writing Agent then drafts the book's chapters, integrating the research findings to maintain flow and clarity.
4.  **Editing Phase:** The draft content from the Writing Agent is then fed into the **Editing Sub-Agent** by the Orchestrator. The Editing Agent performs simulated grammar corrections, improves textual clarity, and removes repetitive phrases to polish the content.
5.  **Formatting Phase:** The polished content is finally sent to the **Formatting Sub-Agent**. This agent applies consistent styling, headings, and spacing, transforming the edited text into a publication-ready format (e.g., HTML structure).
6.  **Final Output:** The Orchestrator receives the fully formatted book content from the Formatting Agent and combines it with the book title into a final, structured output, signaling the completion of the entire book writing process.

This modular approach allows for specialized and efficient handling of each stage, with the Orchestrator ensuring a coherent end product.

## 6. All File Contents

### .claudecode/agents/orchestrator/agent.json
```json
{
  "name": "orchestrator",
  "description": "Main Orchestrator Agent responsible for coordinating the entire book writing process, from research to final formatting."
}
```

### .claudecode/agents/orchestrator/script.js
```javascript
// script.js for the main Orchestrator Agent

async function main(bookTitle, outline) {
    console.log(`Orchestrator: Starting the book writing process for "${bookTitle}"`);

    // --- Step 1: Research ---
    console.log("Orchestrator: Calling Research Sub-Agent...");
    const researchResults = await callAgent("research-agent", { topic: bookTitle, outline: outline });
    console.log("Orchestrator: Research complete.");
    // console.log("Research Results:", researchResults); // For debugging

    // --- Step 2: Writing ---
    console.log("Orchestrator: Calling Writing Sub-Agent...");
    const draftContent = await callAgent("writing-agent", { research: researchResults, outline: outline });
    console.log("Orchestrator: First draft complete.");
    // console.log("Draft Content:", draftContent); // For debugging

    // --- Step 3: Editing ---
    console.log("Orchestrator: Calling Editing Sub-Agent...");
    const editedContent = await callAgent("editing-agent", { content: draftContent });
    console.log("Orchestrator: Editing complete.");
    // console.log("Edited Content:", editedContent); // For debugging

    // --- Step 4: Formatting ---
    console.log("Orchestrator: Calling Formatting Sub-Agent...");
    const formattedBook = await callAgent("formatting-agent", { content: editedContent, title: bookTitle });
    console.log("Orchestrator: Formatting complete.");
    // console.log("Formatted Book:", formattedBook); // For debugging

    // --- Final Output ---
    console.log("Orchestrator: Combining all results into final book output.");
    const finalBookOutput = combineResults(bookTitle, formattedBook);

    console.log("Orchestrator: Book writing process finished.");
    return finalBookOutput;
}

// Placeholder function to simulate calling another sub-agent
async function callAgent(agentName, input) {
    console.log(`  -> Delegating to ${agentName} with input:`, input);
    // In a real Claude Code environment, this would be an actual API call
    // or a mechanism to trigger the specific sub-agent's script.
    // For now, returning mock data.
    switch (agentName) {
        case "research-agent":
            return {
                summary: `Comprehensive research on "${input.topic}" based on outline.`, 
                keywords: ["AI", "book writing", "sub-agents"],
                data_points: ["fact 1", "fact 2"]
            };
        case "writing-agent":
            return `Chapter 1: Introduction\n${input.research.summary}\n\nChapter 2: Development...\n(Full book draft based on research)`;
        case "editing-agent":
            return `[Edited Version] Chapter 1: Introduction\n${input.content.replace("draft", "polished")}\n\nChapter 2: Development...\n(Edited content)`;
        case "formatting-agent":
            return `<book>\n  <title>${input.title}</title>\n  <body>\n${input.content}\n  </body>\n</book>`;
        default:
            return `Output from unknown agent: ${agentName}`;
    }
}

// Placeholder function to combine final results
function combineResults(bookTitle, formattedBook) {
    // In a real scenario, this would create a downloadable file,
    // push to a publishing platform, etc.
    return {
        title: bookTitle,
        content: formattedBook,
        message: `Successfully generated the book "${bookTitle}"!`
    };
}

// Example usage (assuming an environment where 'main' is called with arguments)
// main("The Future of AI in Creative Writing", ["Introduction", "Sub-Agents Explained", "Orchestration", "Conclusion"])
//   .then(result => console.log("Final Book Result:", result))
//   .catch(error => console.error("Orchestrator Error:", error));
```

### .claudecode/agents/research-agent/agent.json
```json
{
  "name": "research-agent",
  "description": "This sub-agent specializes in gathering information, key points, facts, and ideas related to a given topic. It returns structured research content for use by other agents."
}
```

### .claudecode/agents/research-agent/script.js
```javascript
// script.js for the Research Sub-Agent

async function main(input) {
    const { topic, outline } = input;

    console.log(`Research Agent: Starting research for topic: "${topic}"`);

    // Simulate collecting information
    const keyPoints = [
        `Definition of "${topic}" and its relevance to the book.`, 
        `Historical context and evolution of "${topic}".`, 
        `Current trends and significant examples related to "${topic}".`, 
        `Potential challenges or controversies surrounding "${topic}".`
    ];

    const facts = [
        `Fact 1: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."`, 
        `Fact 2: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."`, 
        `Fact 3: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris."`
    ];

    const ideas = [
        `Idea 1: Explore the impact of "${topic}" on future societies.`, 
        `Idea 2: Compare and contrast different approaches to "${topic}".`, 
        `Idea 3: Propose novel solutions or perspectives related to "${topic}".`
    ];

    // If an outline is provided, generate research tailored to it
    if (outline && Array.isArray(outline) && outline.length > 0) {
        outline.forEach((point, index) => {
            keyPoints.push(`Outline Point ${index + 1}: Research findings for "${point}".`);
            facts.push(`Fact related to ${point}: Example data.`);
            ideas.push(`Idea for developing ${point} further.`);
        });
    }

    const structuredResearch = {
        topic: topic,
        summary: `Comprehensive research compiled for the book chapter on "${topic}".`, 
        keyPoints: keyPoints,
        facts: facts,
        ideas: ideas,
        source: "Simulated internal knowledge base and web search"
    };

    console.log(`Research Agent: Research completed for "${topic}".`);
    return structuredResearch;
}

// Example of how this might be called (for testing/demonstration purposes) 
// main({ topic: "Artificial Intelligence", outline: ["History of AI", "Modern AI applications"] })
//   .then(result => console.log("Research Output:", JSON.stringify(result, null, 2)))
//   .catch(error => console.error("Research Agent Error:", error));
```

### .claudecode/agents/writing-agent/agent.json
```json
{
  "name": "writing-agent",
  "description": "This sub-agent takes structured research content and an outline to produce well-written, coherent, and clear chapters for the book."
}
```

### .claudecode/agents/writing-agent/script.js
```javascript
// script.js for the Writing Sub-Agent

async function main(input) {
    const { research, outline } = input;
    const { topic, keyPoints, facts, ideas } = research;

    console.log(`Writing Agent: Starting to write content for topic: "${topic}"`);

    let writtenContent = `<h1>${topic}</h1>\n\n`;

    writtenContent += `<p>This chapter explores the fascinating subject of ${topic}. Drawing upon extensive research, we delve into its core concepts and impact.</p>\n\n`;

    if (outline && Array.isArray(outline) && outline.length > 0) {
        writtenContent += "<h2>Table of Contents:</h2>\n<ul>\n";
        outline.forEach(item => {
            writtenContent += `  <li>${item}</li>\n`;
        });
        writtenContent += "</ul>\n\n";

        outline.forEach((sectionTitle, index) => {
            writtenContent += `<h2>${sectionTitle}</h2>\n`;
            writtenContent += `<p>Here we discuss ${sectionTitle} in detail. Relevant key points include:</p>\n<ul>\n`;
            // Simulate integrating key points relevant to the section
            keyPoints.filter(kp => kp.toLowerCase().includes(sectionTitle.toLowerCase().split(' ')[0] || topic.toLowerCase()))
                     .forEach(kp => writtenContent += `  <li>${kp}</li>\n`);
            if (!keyPoints.some(kp => kp.toLowerCase().includes(sectionTitle.toLowerCase().split(' ')[0] || topic.toLowerCase()))) {
                writtenContent += `  <li>Further exploration of ${sectionTitle} from our research.</li>\n`;
            }
            writtenContent += "</ul>\n\n";

            writtenContent += `<p>Supporting facts for this section:</p>\n<ul>\n`;
            // Simulate integrating facts
            facts.slice(0, 1 + (index % facts.length)).forEach(f => writtenContent += `  <li>${f}</li>\n`); // Use some facts
            writtenContent += "</ul>\n\n";
        });

    } else {
        writtenContent += "<h2>Key Points and Discussions</h2>\n<ul>\n";
        keyPoints.forEach(point => {
            writtenContent += `  <li>${point}. This area is critical to understanding ${topic}.</li>\n`;
        });
        writtenContent += "</ul>\n\n";

        writtenContent += "<h2>Supporting Facts</h2>\n<ul>\n";
        facts.forEach(fact => {
            writtenContent += `  <li>${fact}</li>\n`;
        });
        writtenContent += "</ul>\n\n";

        writtenContent += "<h2>Further Ideas</h2>\n<ul>\n";
        ideas.forEach(idea => {
            writtenContent += `  <li>${idea}. This offers a promising direction for future exploration.</li>\n`;
        });
        writtenContent += "</ul>\n\n";
    }

    writtenContent += `<p>In conclusion, the content on ${topic} has been drafted, maintaining a logical flow and clarity based on the provided research.</p>`;

    console.log(`Writing Agent: Content drafting completed for "${topic}".`);
    return writtenContent;
}

// Example usage (for testing/demonstration purposes)
// const sampleResearch = {
//     topic: "Artificial Intelligence",
//     summary: "Comprehensive research on 'Artificial Intelligence' based on outline.",
//     keyPoints: ["Definition of AI", "Historical context of AI", "Current trends in AI"],
//     facts: ["AI started in the 1950s", "Machine learning is a subset of AI"],
//     ideas: ["Future of AI in daily life", "Ethical implications of AI"]
// };
// const sampleOutline = ["Introduction to AI", "History of AI", "Modern Applications"];
// main({ research: sampleResearch, outline: sampleOutline })
//   .then(result => console.log("Writing Output:", result))
//   .catch(error => console.error("Writing Agent Error:", error));
```

### .claudecode/agents/editing-agent/agent.json
```json
{
  "name": "editing-agent",
  "description": "This sub-agent refines written content by fixing grammar, improving clarity, removing repetition, and ensuring a polished output."
}
```

### .claudecode/agents/editing-agent/script.js
```javascript
// script.js for the Editing Sub-Agent

async function main(input) {
    let { content } = input;

    console.log("Editing Agent: Starting to edit content...");

    // --- 1. Fix Grammar (simulated) ---
    // Replace common typos/grammatical errors
    content = content.replace(/recieve/g, "receive");
    content = content.replace(/their is/g, "there is");
    content = content.replace(/its great/g, "it's great");
    console.log("Editing Agent: Applied grammar corrections.");

    // --- 2. Improve Clarity (simulated) ---
    // Simplify complex phrases
    content = content.replace(/delve into its core concepts and implications/g, "explore its core concepts and impact");
    content = content.replace(/Drawing upon extensive research, we delve into/g, "Based on extensive research, we examine");
    console.log("Editing Agent: Improved clarity in some phrases.");

    // --- 3. Remove Repetitive Sentences (simulated) ---
    // Identify and remove simple repetitive patterns or placeholder phrases
    content = content.replace(/\(Full book draft based on research\)/g, "");
    content = content.replace(/Here we discuss (.*?) in detail. Relevant key points include:/g, "In this section on $1, key points include:");
    content = content.replace(/This area is critical to understanding (.*?)\./g, "This is critical for understanding $1.");
    console.log("Editing Agent: Removed some repetitive or placeholder sentences.");

    // --- 4. Ensure writing is polished (simulated) ---
    // Add a concluding polish statement or adjust tone
    content = content.replace(/In conclusion, the content on (.*?) has been drafted, maintaining a logical flow and clarity based on the provided research\./g, "This concludes the polished draft on $1, ensuring logical flow, clarity, and adherence to the research findings.");
    content = `<!-- Edited by Editing Agent -->\n${content}`;
    console.log("Editing Agent: Ensured overall polish.");

    console.log("Editing Agent: Content editing completed.");
    return content;
}

// Example usage (for testing/demonstration purposes) 
// const sampleWrittenContent = `
// <h1>Artificial Intelligence</h1>

// <p>Drawing upon extensive research, we recieve into its core concepts and implications.</p>

// <h2>Introduction to AI</h2>
// <p>Here we discuss Introduction to AI in detail. Relevant key points include:</p>
// <ul>
//   <li>Definition of AI. This area is critical to understanding Artificial Intelligence.</li>
// </ul>

// <h2>History of AI</h2>
// <p>Here we discuss History of AI in detail. Relevant key points include:</p>
// <ul>
//   <li>Historical context of AI. This area is critical to understanding Artificial Intelligence.</li>
// </ul>

// In conclusion, the content on Artificial Intelligence has been drafted, maintaining a logical flow and clarity based on the provided research.
// `;

// main({ content: sampleWrittenContent })
//   .then(result => console.log("Edited Output:", result))
//   .catch(error => console.error("Editing Agent Error:", error));
```

### .claudecode/agents/formatting-agent/agent.json
```json
{
  "name": "formatting-agent",
  "description": "This sub-agent takes the edited book content and applies consistent formatting, including headings, spacing, and chapter structures, to produce a publication-ready text."
}
```

### .claudecode/agents/formatting-agent/script.js
```javascript
// script.js for the Formatting Sub-Agent

async function main(input) {
    const { content, title } = input;

    console.log(`Formatting Agent: Starting to format the book: "${title}"`);

    let formattedContent = `<article class="book-container">\n`;
    formattedContent += `  <header>\n`;
    formattedContent += `    <h1>${title}</h1>\n`;
    formattedContent += `    <p class="author">Generated by Claude Code Sub-Agents</p>\n`;
    formattedContent += `  </header>\n\n`;

    // Split content by simulated chapter/section markers if any, or just treat as one big block
    const sections = content.split(/<h2>/g); // Assuming H2 is a chapter/major section delimiter

    sections.forEach((section, index) => {
        if (section.trim() === '') return;

        if (index === 0 && !section.startsWith("<!-- Edited by Editing Agent -->")) { // Handle intro before first H2
             formattedContent += `  <section class="intro-content">\n    ${section.trim().split('\n').map(line => `<p>${line}</p>`).join('\n    ')}\n  </section>\n\n`;
        } else {
            // Re-add the H2 tag and process the section
            let processedSection = (index > 0 ? '<h2>' : '') + section.trim();

            // Replace basic newlines with paragraph tags for better spacing and structure
            processedSection = processedSection.split('\n').map(line => {
                line = line.trim();
                if (line.startsWith('<h1>') || line.startsWith('<h2>') || line.startsWith('<h3>') ||
                    line.startsWith('<ul>') || line.startsWith('<li>') || line.startsWith('<!--')) {
                    return line; // Don't wrap existing block-level tags
                }
                return line ? `<p>${line}</p>` : ''; // Wrap non-empty lines in paragraphs
            }).filter(line => line !== '').join('\n');


            // Ensure good spacing around headings and lists
            processedSection = processedSection.replace(/<\/h2>\s*<p>/g, '</h2>\n\n<p>');
            processedSection = processedSection.replace(/<\/ul>\s*<p>/g, '</ul>\n\n<p>');

            formattedContent += `  <section class="chapter-section chapter-${index}">\n`;
            formattedContent += `    ${processedSection.trim()}\n`;
            formattedContent += `  </section>\n\n`;
        }
    });


    formattedContent += `  <footer>\n`;
    formattedContent += `    <p>&copy; ${new Date().getFullYear()} Claude Code Book Publishers</p>\n`;
    formattedContent += `  </footer>\n`;
    formattedContent += `</article>`;

    console.log(`Formatting Agent: Book "${title}" formatting completed.`);
    return formattedContent;
}

// Example usage (for testing/demonstration purposes)
// const sampleEditedContent = `<!-- Edited by Editing Agent -->
// <h1>Artificial Intelligence</h1>

// <p>This chapter explores the fascinating subject of Artificial Intelligence. Based on extensive research, we examine its core concepts and impact.</p>

// <h2>Introduction to AI</h2>
// <p>In this section on Introduction to AI, key points include:</p>
// <ul>
//   <li>Definition of AI. This is critical for understanding Artificial Intelligence.</li>
// </ul>

// <p>Supporting facts for this section:</p>
// <ul>
//   <li>Fact 1: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."</li>
// </ul>

// <h2>History of AI</h2>
// <p>In this section on History to AI, key points include:</p>
// <ul>
//   <li>Historical context of AI. This is critical for understanding Artificial Intelligence.</li>
// </ul>

// <p>Supporting facts for this section:</p>
// <ul>
//   <li>Fact 1: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."</li>
// </ul>
// This concludes the polished draft on Artificial Intelligence, ensuring logical flow, clarity, and adherence to the research findings
// `;

// main({ content: sampleEditedContent, title: "The Power of AI" })
//   .then(result => console.log("Formatted Output:", result))
//   .catch(error => console.error("Formatting Agent Error:", error));
```
