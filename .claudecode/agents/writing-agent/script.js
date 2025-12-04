// script.js for the Writing Sub-Agent

async function main(input) {
    const { research, outline } = input;
    const { topic, keyPoints, facts, ideas } = research;

    console.log(`Writing Agent: Starting to write content for topic: "${topic}"`);

    let writtenContent = `<h1>${topic}</h1>\n\n`;

    writtenContent += `<p>This chapter explores the fascinating subject of ${topic}. Drawing upon extensive research, we delve into its core concepts and implications.</p>\n\n`;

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