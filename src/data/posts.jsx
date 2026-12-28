import blogPostImage1 from "../assets/blogimage1.png";
import blogPostImage2 from "../assets/blogimage2.png";
import blogPostImage3 from "../assets/blogimage3.png";
import flexBoxGuide from "../assets/FlexBoxGuide.png";
import gridGuide from "../assets/GridGuide.png";
import blogimagehtmlsemantic from "../assets/blogimagehtmlsemantic.png";
import blogimagecss from "../assets/blogimagecss.png";
import blogimageflexbox from "../assets/blogimageflexbox.png";
import blogimagehtml from "../assets/blogimagehtml.png";
import blogimagejavascript from "../assets/blogimagejavascript.png";
import blogimageresponsive from "../assets/blogimageresponsive.png";
import blogimagegrid from "../assets/blogimagegrid.png";
import blogimagereact2 from "../assets/blogimagereact2.png";
import blogimagemountainscode from "../assets/blogimagemountainscode.png";
import blogimagenewblocks from "../assets/blogimagenewblocks.png";
import blogimagetrailbridge from "../assets/blogimagetrailbridge.png";
import bloglandscapeimage1 from "../assets/bloglandscapeimage1.png";
import bloglandscape2 from "../assets/bloglandscape2.png";
import mountainmovie from "../assets/mountainmovieblog.png";
import alpinedawnriver from "../assets/alpinedawnriver.png";
import cabinmailbox from "../assets/cabinmailbox.png";
import clocksoutofsync from "../assets/clocksoutofsync.png";
import gatetrailmountains from "../assets/gatetrailmountains.png";
import trailthrumountains from "../assets/trailthrumountains.png";


export const postsData = [
  {
    id: 1,
    mileMarker: 0,
    category: "INTRODUCTORY",
    title: "Learning to Code: Welcome to Basecamp",
    excerpt:
      "A record of what I learn, what I build, and how I solve problems along the way.",
    image: blogimagemountainscode,
    imageAlt: "laptop and notebook with mountain backdrop",
    elevation: "0 FT",
    readTime: "3 MIN READ",
    comments: 0,
    featured: true,
    date: "October 1, 2026",
    slug: "learning-to-code",
    content: [
      {
        type: "paragraph",
        text: "I can follow a lesson and understand the code on the screen. Then I open my own project and find new questions.",
      },
      {
        type: "paragraph",
        text: "Where should this component go? Why does the layout change? How do I get the data onto the page?",
      },
      {
        type: "paragraph",
        text: "Those questions are part of why I started this blog.",
      },
      {
        type: "paragraph",
        text: "I’m Cassie, a front-end development student based in Alaska. I’m learning to build websites with HTML, CSS, JavaScript, and React.",
      },
      {
        type: "paragraph",
        text: "Cassie Codes Basecamp is where I will document that work.",
      },
      {
        type: "heading",
        text: "Why I started this blog",
        id: "why-blog",
      },
      {
        type: "paragraph",
        text: "A working page shows the result. It does not always show the decisions, errors, and changes that produced it.",
      },
      {
        type: "paragraph",
        text: "I want to record those steps while they are still clear in my mind.",
      },
      {
        type: "paragraph",
        text: "Writing gives me a way to check my understanding. If I cannot explain a concept clearly, I know I need more practice.",
      },
      {
        type: "paragraph",
        text: "It also gives me a record I can use when I meet the same problem again.",
      },
      {
        type: "callout",
        title: "ABOUT THIS BLOG",
        text: "Topics: HTML, CSS, JavaScript, React, and website design. Format: Project notes, code examples, and explanations. Perspective: A student working toward a front-end development career. Purpose: To explain what I learn through practice.",
      },
      {
        type: "heading",
        text: "What you will find here",
        id: "what-you-will-find",
      },
      {
        type: "paragraph",
        text: "Some posts will focus on one concept, such as how to pass data between React components.",
      },
      {
        type: "paragraph",
        text: "Others will describe a problem from one of my projects. I will explain what happened, what I checked, and what changed.",
      },
      {
        type: "paragraph",
        text: "I also plan to write about design decisions. These include page structure, text size, color, and layouts for different screen sizes.",
      },
      {
        type: "paragraph",
        text: "When I share a solution, I will include enough context to explain why I used it.",
      },
      {
        type: "heading",
        text: "Why “Basecamp”?",
        id: "why-basecamp",
      },
      {
        type: "paragraph",
        text: "I chose the name because I wanted a place to collect my notes and prepare for the next step.",
      },
      {
        type: "paragraph",
        text: "The outdoor theme also connects this blog to my life in Alaska.",
      },
      {
        type: "paragraph",
        text: "Each post will record a specific part of my progress. Over time, those posts will show how my understanding changes.",
      },
      {
        type: "heading",
        text: "This website is part of the work",
        id: "building-the-blog",
      },
      {
        type: "paragraph",
        text: "The blog itself gives me a project to build as I learn.",
      },
      {
        type: "paragraph",
        text: "It gives me practical questions about components, navigation, article layouts, and data.",
      },
      {
        type: "paragraph",
        text: "Each change asks me to connect a lesson with a real task. Sometimes that connection is clear. Sometimes I need to stop and review the basics.",
      },
      {
        type: "paragraph",
        text: "Both experiences belong here.",
      },
      {
        type: "callout",
        title: "WHAT EACH TECHNICAL POST WILL EXPLAIN",
        text: "The problem, the approach I tried, the result, and any limits I found.",
      },
      {
        type: "heading",
        text: "Where I am now",
        id: "where-i-am-now",
      },
      {
        type: "paragraph",
        text: "I am still developing my skills and working toward my first front-end role.",
      },
      {
        type: "paragraph",
        text: "I want to build websites that are clear, accessible, and easy to use. I also want to understand the code well enough to explain my decisions.",
      },
      {
        type: "paragraph",
        text: "This first post gives that work a starting point.",
      },
      {
        type: "paragraph",
        text: "Welcome to Cassie Codes Basecamp.",
      },
    ],
  },
  {
    id: 2,
    mileMarker: 1,
    category: "HTML",
    title: "HTML Recap: Building a Clear Page Structure",
    excerpt:
      "A practical review of HTML elements, page structure, text, links, images, lists, and accessible form basics.",
    image: blogimagehtml,
    elevation: "50 ft",
    readTime: "8 min read",
    comments: 0,
    featured: false,
    slug: "html-recap",
    content: [
      {
        type: "paragraph",
        text: "Notes and takeaways from my HTML module.  Before a page has a color palette or a responsive layout, it needs a clear structure. HTML gives the content that structure.",
      },
      {
        type: "paragraph",
        text: "This recap brings together the elements in my Frontend Simplified HTML cheat sheet. It covers document structure, text, links, images, lists, and forms.",
      },
      {
        type: "callout",
        title: "THE MAIN IDEA",
        text: "HTML describes the role of content. A heading introduces a topic, a link leads somewhere, and a label identifies a form control. CSS controls how these elements look.",
      },
      {
        type: "heading",
        text: "Understanding elements and attributes",
        id: "html-elements",
      },
      {
        type: "paragraph",
        text: "HTML stands for HyperText Markup Language. Most elements have an opening tag, content, and a closing tag.",
      },
      {
        type: "code",
        code: "<p>This is a paragraph.</p>",
      },
      {
        type: "paragraph",
        text: "The tags identify the paragraph. Together with the content, they form the element. Closing tags use a forward slash before the tag name.",
      },
      {
        type: "subheading",
        text: "Some elements have no closing tag",
      },
      {
        type: "paragraph",
        text: "Elements such as img, input, br, and hr cannot contain child content. These are called void elements. The meta and link elements are also void elements.",
      },
      {
        type: "code",
        code: '<img src="images/profile.jpg" alt="Cassie beside a mountain lake">\n<br>\n<input type="text" name="name">',
      },
      {
        type: "callout",
        title: "HTML AND JSX",
        text: "In HTML, void elements do not need a trailing slash. In React JSX, write them with a closing slash, such as <img />. The examples in this article show HTML.",
      },
      {
        type: "subheading",
        text: "Attributes add information",
      },
      {
        type: "paragraph",
        text: "Attributes go inside the opening tag. They can identify a destination, specify an image source, or set the type of a form input.",
      },
      {
        type: "code",
        code: '<a href="https://www.nasa.gov/" target="_blank" rel="noopener">\n  Visit NASA\n</a>',
      },
      {
        type: "paragraph",
        text: "The href attribute supplies the destination. The target value requests a new browsing context, usually a tab. The rel value prevents opener access.",
      },
      {
        type: "heading",
        text: "Nesting elements in a clear order",
        id: "html-nesting",
      },
      {
        type: "paragraph",
        text: "Nesting places one element inside another. Proper nesting closes the inner element before its parent.",
      },
      {
        type: "code",
        code: "<div>\n  <h2>About this blog</h2>\n  <p>I am learning <strong>front-end development</strong>.</p>\n</div>",
      },
      {
        type: "paragraph",
        text: "Indentation makes this relationship easier to read. It helps reveal which elements belong together and where a closing tag is missing.",
      },
      {
        type: "paragraph",
        text: "Not every element can contain every other element. For example, a paragraph cannot contain a section heading. Valid nesting depends on the elements involved.",
      },
      {
        type: "heading",
        text: "Starting with the document structure",
        id: "html-document",
      },
      {
        type: "paragraph",
        text: "A complete HTML document has a shared starting structure. The head contains document information. The body contains the page content.",
      },
      {
        type: "code",
        code: '<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <meta charset="UTF-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1.0">\n    <title>Cassie Codes Basecamp</title>\n  </head>\n  <body>\n    <h1>Welcome to Basecamp</h1>\n    <p>Notes from my front-end development studies.</p>\n  </body>\n</html>',
      },
      {
        type: "list",
        items: [
          "The doctype requests standards mode in the browser.",
          "The lang attribute identifies the document language.",
          "The charset declaration sets the character encoding.",
          "The viewport setting supports layouts that adapt to device width.",
          "The title supplies the document title, commonly shown in the browser tab.",
        ],
      },
      {
        type: "paragraph",
        text: "The head and header elements serve different purposes. The head holds document information. A header introduces a page or a section inside the body.",
      },
      {
        type: "heading",
        text: "Giving text a useful hierarchy",
        id: "html-text",
      },
      {
        type: "paragraph",
        text: "Headings describe the organization of the content. A clear page can use one h1 for its main title, h2 for major sections, and h3 for subsections.",
      },
      {
        type: "paragraph",
        text: "Heading levels should follow the content structure. CSS can change their visual size without changing their meaning.",
      },
      {
        type: "code",
        code: "<h1>My HTML Recap</h1>\n<h2>Text elements</h2>\n<h3>Paragraphs and emphasis</h3>\n<p>Each paragraph develops one idea.</p>\n<p>This is <strong>important</strong>. This has <em>emphasis</em>.</p>",
      },
      {
        type: "paragraph",
        text: "The strong element marks importance. The em element adds stress emphasis. Browsers commonly display them with bold and italic text.",
      },
      {
        type: "paragraph",
        text: "The b and i elements have other text-level meanings. Their default appearance does not make them interchangeable with strong and em.",
      },
      {
        type: "paragraph",
        text: "The br element creates a line break within text, such as an address. Separate paragraphs belong in separate p elements.",
      },
      {
        type: "callout",
        title: "COMMENTS ARE VISIBLE IN THE SOURCE",
        text: "An HTML comment does not appear as page content, but visitors can inspect it. Comments are useful for development notes and must not contain private information.",
      },
      {
        type: "heading",
        text: "Connecting pages and displaying images",
        id: "html-links-images",
      },
      {
        type: "subheading",
        text: "Links need meaningful destinations",
      },
      {
        type: "paragraph",
        text: "An anchor element creates a hyperlink when it has an href attribute. Descriptive link text helps readers understand where it leads.",
      },
      {
        type: "code",
        code: '<a href="about.html">About Cassie</a>\n<a href="#contact">Jump to the contact section</a>\n\n<section id="contact">\n  <h2>Contact</h2>\n  <p>Ways to get in touch.</p>\n</section>',
      },
      {
        type: "paragraph",
        text: "A fragment such as #contact points to an element with that ID. A bare # is not an inactive placeholder; it can move the page to the top.",
      },
      {
        type: "subheading",
        text: "Images need context",
      },
      {
        type: "paragraph",
        text: "The src attribute identifies the image resource. Alternative text communicates the purpose or relevant content when the image cannot be seen.",
      },
      {
        type: "paragraph",
        text: "Informative images need useful descriptions. Decorative images generally use an empty alt attribute so assistive technology can skip them.",
      },
      {
        type: "code",
        code: '<a href="about.html">\n  <img src="images/profile.jpg" alt="About Cassie">\n</a>',
      },
      {
        type: "paragraph",
        text: "An image inside a link can act as its clickable content. If the image is the only link content, its alternative text should identify the destination.",
      },
      {
        type: "heading",
        text: "Organizing a page with semantic elements",
        id: "html-semantic-layout",
      },
      {
        type: "paragraph",
        text: "Semantic elements describe the role of page regions. They add structure that browsers and assistive technology can use.",
      },
      {
        type: "list",
        items: [
          "header introduces a page or section.",
          "nav groups a major set of navigation links.",
          "main identifies the primary page content.",
          "section groups content around a theme, usually with a heading.",
          "footer holds closing or supporting information.",
          "div groups content when a more meaningful element does not fit.",
        ],
      },
      {
        type: "code",
        code: '<header>\n  <nav aria-label="Main navigation">\n    <a href="index.html">Home</a>\n    <a href="blog.html">Articles</a>\n  </nav>\n</header>\n<main>\n  <h1>HTML Recap</h1>\n  <section>\n    <h2>What I covered</h2>\n    <p>Document structure, content, and forms.</p>\n  </section>\n</main>\n<footer>\n  <p>Cassie Codes Basecamp</p>\n</footer>',
      },
      {
        type: "paragraph",
        text: "These elements do not create a finished layout on their own. CSS still controls spacing, alignment, and presentation.",
      },
      {
        type: "heading",
        text: "Choosing the right kind of list",
        id: "html-lists",
      },
      {
        type: "paragraph",
        text: "An unordered list uses ul when sequence is not important. An ordered list uses ol when the sequence matters. Both contain li elements.",
      },
      {
        type: "code",
        code: "<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n  <li>JavaScript</li>\n</ul>\n\n<ol>\n  <li>Create the document.</li>\n  <li>Add the content.</li>\n  <li>Check the page in a browser.</li>\n</ol>",
      },
      {
        type: "paragraph",
        text: "A nested list belongs inside its parent list item. Navigation links can also appear inside list items when they form a related collection.",
      },
      {
        type: "heading",
        text: "Building forms with clear labels",
        id: "html-forms",
      },
      {
        type: "paragraph",
        text: "Forms collect information. The form element groups controls, labels identify them, and input types specify the kind of data or choice expected.",
      },
      {
        type: "subheading",
        text: "Matching controls to the task",
      },
      {
        type: "list",
        items: [
          "text accepts short text.",
          "email provides basic email-format validation for nonempty values.",
          "password masks entered text on screen.",
          "radio supports one selected option in a group with a shared name.",
          "checkbox supports independent choices.",
          "textarea accepts longer text.",
          "select and option provide a menu of choices.",
          "A submit input or submit button starts form submission.",
        ],
      },
      {
        type: "code",
        code: '<form action="/contact" method="post">\n  <label for="name">Name</label>\n  <input id="name" name="name" type="text" required>\n\n  <label for="email">Email</label>\n  <input id="email" name="email" type="email" required>\n\n  <label for="topic">Topic</label>\n  <select id="topic" name="topic">\n    <option value="project">Project question</option>\n    <option value="hello">Just saying hello</option>\n  </select>\n\n  <label for="message">Message</label>\n  <textarea id="message" name="message" rows="4" required></textarea>\n\n  <input type="submit" value="Send message">\n</form>',
      },
      {
        type: "paragraph",
        text: "Each label’s for value matches its control’s id. The name attributes identify submitted values. The required attribute marks controls that need a value.",
      },
      {
        type: "paragraph",
        text: "A placeholder can provide an example, but it does not replace a visible label. It disappears when the user enters text.",
      },
      {
        type: "callout",
        title: "A FORM NEEDS A WORKING DESTINATION",
        text: "The /contact address above is an example endpoint. HTML alone does not deliver the message. The form needs a server or service that processes submissions. Browser validation does not replace server validation, and a password field does not encrypt data.",
      },
      {
        type: "heading",
        text: "My HTML review checklist",
        id: "html-review",
      },
      {
        type: "paragraph",
        text: "The cheat sheet gives me a practical set of checks before adding more styles or behavior.",
      },
      {
        type: "list",
        items: [
          "Check closing tags and valid nesting.",
          "Choose heading levels by content hierarchy.",
          "Use meaningful page regions where they fit.",
          "Check link destinations and image paths.",
          "Provide appropriate image alternatives.",
          "Keep list items inside their lists.",
          "Give form controls labels, IDs, and submission names.",
          "Test the page in a browser and inspect unexpected results.",
        ],
      },
      {
        type: "paragraph",
        text: "These foundations carry into larger projects. Clear HTML gives each piece of content a purpose and makes the next layer of development easier to explain.",
      },
    ],
  },
    {
    id: 3,
    mileMarker: 2,
    category: "HTML",
    title: "Semantic HTML: Giving Page Content Meaning",
    excerpt:
      "A concise guide to choosing meaningful HTML elements for blog articles, navigation, page sections, and supporting content.",
    image: blogimagehtmlsemantic,
    elevation: "100 ft",
    readTime: "4 min read",
    comments: 0,
    featured: false,
    slug: "semantic-html",
        "content": [
      {
        "type": "paragraph",
        "text": "HTML does more than group content into boxes. The elements I choose can explain what each part of a page means."
      },
      {
        "type": "paragraph",
        "text": "Semantic HTML gives those parts clear roles. For a blog, that includes navigation, the main article, and supporting information."
      },
      {
        "type": "heading",
        "text": "Choose elements by purpose",
        "id": "semantic-purpose"
      },
      {
        "type": "paragraph",
        "text": "A div is a general container. Semantic elements describe the content they contain. CSS still controls their appearance."
      },
      {
        "type": "list",
        "items": [
          "header introduces a page or section.",
          "nav groups major navigation links.",
          "main contains the page’s primary content.",
          "article contains a self-contained piece, such as a blog post.",
          "section groups content around a theme, usually with a heading.",
          "aside contains related information that is separate from the main discussion.",
          "footer contains information about its page or nearest section, such as authorship."
        ]
      },
      {
        "type": "heading",
        "text": "Article or section",
        "id": "article-or-section"
      },
      {
        "type": "paragraph",
        "text": "A blog post fits inside an article because it makes sense as an independent piece. Its main topics can use sections."
      },
      {
        "type": "callout",
        "title": "A USEFUL CHECK",
        "text": "Could this content stand on its own? Consider article. Does it group one topic within a larger piece? Consider section. For a styling wrapper without a specific meaning, div remains useful."
      },
      {
        "type": "heading",
        "text": "A simple blog structure",
        "id": "semantic-example"
      },
      {
        "type": "code",
        "code": "<header>\n  <nav aria-label=\"Main navigation\">\n    <a href=\"index.html\">Home</a>\n    <a href=\"blog.html\">Articles</a>\n  </nav>\n</header>\n\n<main>\n  <article>\n    <header>\n      <h1>Understanding Semantic HTML</h1>\n      <p>By Cassie</p>\n    </header>\n    <section>\n      <h2>Give content a clear role</h2>\n      <p>Choose elements that describe their content.</p>\n    </section>\n    <footer>\n      <p>Filed under HTML</p>\n    </footer>\n  </article>\n</main>"
      },
      {
        "type": "paragraph",
        "text": "A page can have a site header and an article header. Their meaning depends on context. The same applies to footers."
      },
      {
        "type": "heading",
        "text": "Small details matter too",
        "id": "semantic-details"
      },
      {
        "type": "paragraph",
        "text": "The figure element groups self-contained content, such as an illustration. Its figcaption provides a caption."
      },
      {
        "type": "paragraph",
        "text": "The details element creates a disclosure control. Its summary supplies the visible label that opens or closes the additional content."
      },
      {
        "type": "heading",
        "text": "My takeaway",
        "id": "semantic-takeaway"
      },
      {
        "type": "paragraph",
        "text": "I want to choose tags by content purpose before adding styles. Meaningful structure makes the markup easier to understand and supports navigation with assistive technology."
      },
      {
        "type": "paragraph",
        "text": "Semantic tags are one part of accessibility. Clear headings, useful link text, image alternatives, and keyboard access still matter."
      },
      {
        "type": "heading",
        "text": "Reference",
        "id": "semantic-reference"
      },
      {
        "type": "paragraph",
        "text": "W3Schools: HTML Semantic Elements — https://www.w3schools.com/html/html5_semantic_elements.asp"
      }
    ]
  },

  {
    id: 4,
    mileMarker: 3,
    category: "CSS",
    title: "CSS Foundations: From Spacing to Responsive Layouts",
    excerpt:
      "A review of the CSS concepts from Module 2, including the box model, Flexbox, positioning, and responsive design.",
    image: blogPostImage3,
    elevation: "200 ft",
    readTime: "6 min read",
    comments: 0,
    featured: false,
    slug: "css-recap",
    content: [
      {
        type: "paragraph",
        text: "Notes from my CSS Module.  A page can contain all the right information and still be difficult to read. Text needs space. Related elements need clear groups. Navigation needs a layout that works at different screen sizes.",
      },
      {
        type: "paragraph",
        text: "Module 2 of Front End Simplified covered the CSS tools that help solve these problems. This post collects the main concepts from my notes.",
      },
      {
        type: "callout",
        title: "MODULE AT A GLANCE",
        text: "CSS rules and stylesheets; spacing and sizing; typography and color; selectors and BEM; Flexbox; positioning and interaction states; responsive layouts and animation.",
      },
      {
        type: "heading",
        text: "Starting with CSS rules",
        id: "css-rules",
      },
      {
        type: "paragraph",
        text: "CSS stands for Cascading Style Sheets. It controls how HTML content appears, including its colors, spacing, and layout.",
      },
      {
        type: "paragraph",
        text: "A rule contains a selector and declarations. In h1 { color: green; }, h1 selects the heading. The color property receives the value green.",
      },
      {
        type: "paragraph",
        text: "Inline CSS goes inside an HTML element’s style attribute. An external stylesheet stores rules in a separate file linked to the page.",
      },
      {
        type: "paragraph",
        text: "A shared stylesheet makes repeated styles easier to maintain. A change to one class can update every element that uses it.",
      },
      {
        type: "heading",
        text: "Understanding the space around an element",
        id: "box-model",
      },
      {
        type: "paragraph",
        text: "The box model describes four layers: content, padding, border, and margin. These layers explain much of the space we see on a page.",
      },
      {
        type: "paragraph",
        text: "Padding separates the content from its border. Margin creates space outside the border. These properties solve different spacing problems.",
      },
      {
        type: "paragraph",
        text: "If text sits too close to a card’s edge, padding can help. If two cards sit too close together, the layout needs external spacing.",
      },
      {
        type: "paragraph",
        text: "The box-sizing property also affects dimensions. With content-box, padding and borders add to the declared width. With border-box, they fit inside it.",
      },
      {
        type: "callout",
        title: "SIZE CHECK",
        text: "A content-box card with width: 300px, 20px padding on each side, and 2px borders has a total border-box width of 344px. With box-sizing: border-box, its total width is 300px. Margin is outside both measurements.",
      },
      {
        type: "paragraph",
        text: "Centering depends on what needs to move. text-align: center centers inline content inside a container. Automatic side margins can center a constrained block.",
      },
      {
        type: "paragraph",
        text: "Browser developer tools make these differences visible. Inspecting the box model provides a better starting point than changing spacing values at random.",
      },
      {
        type: "heading",
        text: "Making text easier to read",
        id: "typography-color",
      },
      {
        type: "paragraph",
        text: "Typography gives content a clear order. Font size and weight can separate a heading from supporting text. Line height gives each line space.",
      },
      {
        type: "paragraph",
        text: "Color supports that order. The color property changes text color, while background-color changes the background of an element’s box.",
      },
      {
        type: "paragraph",
        text: "The module introduced named colors, hexadecimal values, and RGB values. These are different ways to specify a color.",
      },
      {
        type: "paragraph",
        text: "Readability still depends on the combination of foreground and background. A chosen palette needs enough contrast, and important information needs cues beyond color.",
      },
      {
        type: "heading",
        text: "Keeping styles organized",
        id: "selectors-bem",
      },
      {
        type: "paragraph",
        text: "Selectors determine which elements receive a rule. Type selectors target tags such as p. Class selectors target reusable names such as .card.",
      },
      {
        type: "paragraph",
        text: "An ID selector targets a name such as #introduction. IDs should be unique within the document.",
      },
      {
        type: "paragraph",
        text: "Specificity helps resolve competing declarations. For simple selectors, an ID has greater specificity than a class. A class has greater specificity than a type.",
      },
      {
        type: "paragraph",
        text: "Source order breaks a tie when the other cascade conditions are equal. This is why checking the active rules matters when a style seems ignored.",
      },
      {
        type: "paragraph",
        text: "BEM provides a naming pattern for components. The name stands for Block, Element, Modifier.",
      },
      {
        type: "paragraph",
        text: "For a card, .card names the block. The class .card__title names an element inside it. The class .card--featured names a variation.",
      },
      {
        type: "paragraph",
        text: "This pattern lets a featured card share the base styles. Only the differences need additional rules.",
      },
      {
        type: "heading",
        text: "Arranging content with Flexbox",
        id: "flexbox",
      },
      {
        type: "paragraph",
        text: "Flexbox lets a container arrange its direct children. It starts with display: flex on the parent.",
      },
      {
        type: "paragraph",
        text: "The flex-direction property sets the main axis. A row follows the inline axis. A column follows the block axis.",
      },
      {
        type: "paragraph",
        text: "The justify-content property distributes items along the main axis. The align-items property aligns them along the cross axis.",
      },
      {
        type: "callout",
        title: "FLEXBOX CHECK",
        text: "The alignment properties follow the axes. In a typical horizontal writing mode, changing flex-direction from row to column makes the main axis vertical. justify-content then controls vertical distribution.",
      },
      {
        type: "paragraph",
        text: "The gap property adds consistent space between items. The flex-wrap property lets items move onto additional lines when necessary.",
      },
      {
        type: "paragraph",
        text: "Nested layouts need their own containers. A navigation bar can use Flexbox to separate its logo and links. The link group can use Flexbox too.",
      },
      {
        type: "paragraph",
        text: "The order property changes visual order. It does not change the document order, so visual changes need to preserve a sensible reading and keyboard sequence.",
      },
      {
        type: "heading",
        text: "Positioning and layering elements",
        id: "positioning",
      },
      {
        type: "paragraph",
        text: "Normal flow determines the usual arrangement of content. Relative positioning keeps an element’s original space while allowing a visual offset.",
      },
      {
        type: "paragraph",
        text: "Absolute positioning removes an element from normal flow. A card badge is one example of where this can be useful.",
      },
      {
        type: "paragraph",
        text: "A common pattern gives the card position: relative and the badge position: absolute. The badge can then sit near a card corner.",
      },
      {
        type: "paragraph",
        text: "Overflow controls content that extends beyond a box. The hidden value clips it. The auto value allows scrolling when needed.",
      },
      {
        type: "paragraph",
        text: "The z-index property helps control overlapping layers. Its effect depends on stacking contexts, so a larger number does not always solve a layering problem.",
      },
      {
        type: "heading",
        text: "Showing interaction states",
        id: "interaction-states",
      },
      {
        type: "paragraph",
        text: "Pseudo-classes describe states or conditions. Examples include :hover, :focus, :active, and :nth-child().",
      },
      {
        type: "paragraph",
        text: "A visible focus indicator shows keyboard users which control has focus. Hover feedback alone does not provide the same information.",
      },
      {
        type: "paragraph",
        text: "Pseudo-elements target a generated or selected part of an element. The module used ::before and ::after for details such as arrows and underlines.",
      },
      {
        type: "paragraph",
        text: "Tooltips and modals combine several of these ideas. Their behavior also needs keyboard access, appropriate focus handling, and usable controls.",
      },
      {
        type: "heading",
        text: "Adapting the layout and adding motion",
        id: "responsive-motion",
      },
      {
        type: "paragraph",
        text: "Responsive design allows the same content to fit different viewport sizes. Fluid measurements and media queries help the layout adapt.",
      },
      {
        type: "paragraph",
        text: "A max-width media query applies at or below its specified width. It can change a card row into a column when space becomes limited.",
      },
      {
        type: "paragraph",
        text: "Breakpoints should follow the content. Resizing the browser helps reveal where the layout needs a change.",
      },
      {
        type: "paragraph",
        text: "The module also covered transitions, keyframes, transforms, and opacity. These tools can add feedback or introduce content with a small visual change.",
      },
      {
        type: "paragraph",
        text: "Transforms can move, resize, or rotate an element without rearranging surrounding content. Keyframes define stages of an animation.",
      },
      {
        type: "paragraph",
        text: "When combining transform functions, they belong in the same declaration. Separate competing declarations can replace each other.",
      },
      {
        type: "heading",
        text: "Bringing the concepts together",
        id: "next-practice",
      },
      {
        type: "paragraph",
        text: "The final review brings these topics into one practice challenge: a responsive hero section with a button, a wrapping gallery, and a positioned badge.",
      },
      {
        type: "paragraph",
        text: "That challenge gives each property a purpose. Spacing supports readability. Flexbox arranges the cards. Positioning anchors the badge. Media queries adapt the layout.",
      },
      {
        type: "callout",
        title: "TRAIL NOTE",
        text: "The useful question is: which CSS tool fits this problem? Understanding that choice gives me a clearer direction for the next change.",
      },
      {
        type: "paragraph",
        text: "These notes give me a reference for future projects. My next step is to practice combining the concepts and explaining why each rule belongs.",
      },
    ],
  },
      {
    id: 5,
    mileMarker: 4,
    category: "CSS",
    title: "Flexbox Guide: Direction, Alignment, and Flexible Layouts",
    excerpt:
      "A visual Flexbox reference with practical examples for direction, alignment, wrapping, spacing, and item growth.",
    image: blogimageflexbox,
    elevation: "300 ft",
    readTime: "6 min read",
    comments: 0,
    featured: false,
    slug: "css-flex-box",
    content: [
      {
        "type": "paragraph",
        "text": "A navigation bar, a row of article cards, and a centered button group have something in common. Each needs a way to arrange related elements."
      },
      {
        "type": "paragraph",
        "text": "Flexbox provides that control. This guide brings eight useful properties together so I can check their roles while building a layout."
      },
      {
        "type": "image",
        "src": flexBoxGuide,
        "alt": "Basecamp Blog Flexbox reference showing display, direction, alignment, wrapping, spacing, and item growth.",
        "caption": "My Basecamp Blog Flexbox guide. The examples below explain how the properties work together."
      },
      {
        "type": "callout",
        "title": "START WITH THE AXES",
        "text": "justify-content works along the main axis. align-items works along the cross axis. flex-direction sets the main axis, so alignment does not always mean horizontal or vertical."
      },
      {
        "type": "heading",
        "text": "Create the flex container",
        "id": "flex-container"
      },
      {
        "type": "paragraph",
        "text": "Set display: flex on the parent. Its direct children become flex items. Nested elements need their own flex container if they also need a Flexbox layout."
      },
      {
        "type": "code",
        "code": ".container {\n  display: flex;\n}"
      },
      {
        "type": "paragraph",
        "text": "Container properties arrange the group. Item properties, such as align-self and flex-grow, control individual children."
      },
      {
        "type": "heading",
        "text": "Choose a direction",
        "id": "flex-direction"
      },
      {
        "type": "paragraph",
        "text": "The default flex-direction is row. In a typical English page, row places items from left to right. The column value stacks them vertically."
      },
      {
        "type": "code",
        "code": ".container {\n  display: flex;\n  flex-direction: column;\n}"
      },
      {
        "type": "paragraph",
        "text": "The row-reverse and column-reverse values reverse the visual direction. They do not rearrange the HTML, so the reading and keyboard sequence still need care."
      },
      {
        "type": "heading",
        "text": "Distribute space along the main axis",
        "id": "justify-content"
      },
      {
        "type": "paragraph",
        "text": "The justify-content property controls distribution along the main axis when space is available. The center value groups items in the middle."
      },
      {
        "type": "list",
        "items": [
          "flex-start places the group at the start.",
          "center places the group in the center.",
          "flex-end places the group at the end.",
          "space-between distributes space between items, with the outer items at the edges.",
          "space-around gives each item space on both sides; interior spaces are twice the outer spaces.",
          "space-evenly makes the spaces between items and at the edges equal."
        ]
      },
      {
        "type": "code",
        "code": ".container {\n  display: flex;\n  justify-content: space-between;\n}"
      },
      {
        "type": "paragraph",
        "text": "With a column direction, the main axis runs vertically in a typical horizontal writing mode. Visible vertical distribution needs available height in the container."
      },
      {
        "type": "heading",
        "text": "Align items across the main axis",
        "id": "align-items"
      },
      {
        "type": "paragraph",
        "text": "The align-items property controls cross-axis alignment. Common values include stretch, flex-start, center, flex-end, and baseline."
      },
      {
        "type": "code",
        "code": ".container {\n  display: flex;\n  min-height: 12rem;\n  align-items: center;\n}"
      },
      {
        "type": "paragraph",
        "text": "In a row layout, this example centers items vertically. In a column layout, the cross axis runs horizontally in a typical English page."
      },
      {
        "type": "callout",
        "title": "READING THE ALIGNMENT DIAGRAM",
        "text": "The guide shows the common alignment values. baseline aligns text baselines, so it is easiest to test with visible text at different sizes. stretch generally stretches items with an automatic cross size, subject to size constraints."
      },
      {
        "type": "heading",
        "text": "Allow the layout to wrap",
        "id": "flex-wrap"
      },
      {
        "type": "paragraph",
        "text": "Flex items stay on one line by default. They can shrink, or overflow when their constraints prevent them from fitting."
      },
      {
        "type": "paragraph",
        "text": "The wrap value lets the container place items on additional lines. Item sizes still affect when wrapping happens."
      },
      {
        "type": "code",
        "code": ".gallery {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n}\n\n.gallery__card {\n  flex: 1 1 16rem;\n  min-width: 0;\n}"
      },
      {
        "type": "paragraph",
        "text": "This example gives each card a starting size of 16rem. Cards can grow or shrink, and they wrap when another card cannot fit on the line."
      },
      {
        "type": "heading",
        "text": "Set consistent space with gap",
        "id": "flex-gap"
      },
      {
        "type": "paragraph",
        "text": "The gap property creates gutters between items and flex lines. It does not add space around the container’s outer edges. Padding can provide that outer space."
      },
      {
        "type": "code",
        "code": ".gallery {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1.5rem;\n  padding: 1rem;\n}"
      },
      {
        "type": "paragraph",
        "text": "Gap keeps repeated spacing in one place. Content distribution can add further space, so combining gap with space-between can produce larger visible separations."
      },
      {
        "type": "heading",
        "text": "Adjust one item with align-self",
        "id": "align-self"
      },
      {
        "type": "paragraph",
        "text": "The align-self property lets one flex item use a different cross-axis alignment from the group."
      },
      {
        "type": "code",
        "code": ".container {\n  display: flex;\n  min-height: 12rem;\n  align-items: flex-start;\n}\n\n.container__featured {\n  align-self: center;\n}"
      },
      {
        "type": "paragraph",
        "text": "The featured item sits in the cross-axis center while the others remain at the start. This changes alignment without changing the group’s main-axis distribution."
      },
      {
        "type": "heading",
        "text": "Share extra space with flex-grow",
        "id": "flex-grow"
      },
      {
        "type": "paragraph",
        "text": "The flex-grow property controls how items share positive free space along the main axis. Its default value is zero."
      },
      {
        "type": "code",
        "code": ".item {\n  flex-basis: 0;\n  flex-grow: 1;\n  min-width: 0;\n}\n\n.item--featured {\n  flex-grow: 2;\n}"
      },
      {
        "type": "paragraph",
        "text": "With equal zero bases, the featured item receives two shares while each other item receives one. Padding, borders, and constraints can affect final dimensions."
      },
      {
        "type": "callout",
        "title": "GROWTH IS NOT ALWAYS FINAL WIDTH",
        "text": "flex-grow: 2 does not automatically make an item twice as wide as another item. Growth factors distribute extra space after the starting sizes are considered. The guide’s proportions are an illustration."
      },
      {
        "type": "heading",
        "text": "Put the properties to work",
        "id": "flexbox-example"
      },
      {
        "type": "paragraph",
        "text": "A blog card row combines several of these properties. The parent controls wrapping and spacing. Each card controls its flexible size."
      },
      {
        "type": "code",
        "code": "<div class=\"post-grid\">\n  <article class=\"post-grid__card\">HTML recap</article>\n  <article class=\"post-grid__card\">CSS foundations</article>\n  <article class=\"post-grid__card\">JavaScript foundations</article>\n</div>\n\n<style>\n  .post-grid {\n    display: flex;\n    flex-wrap: wrap;\n    gap: 1.5rem;\n    align-items: stretch;\n  }\n\n  .post-grid__card {\n    flex: 1 1 16rem;\n    min-width: 0;\n    padding: 1.5rem;\n    border: 1px solid #c6cfc4;\n    border-radius: 0.75rem;\n    overflow-wrap: anywhere;\n  }\n</style>"
      },
      {
        "type": "paragraph",
        "text": "This is a standalone HTML example. In React JSX, class becomes className, and the CSS can go in a separate stylesheet."
      },
      {
        "type": "heading",
        "text": "My Flexbox check before changing values",
        "id": "flexbox-checklist"
      },
      {
        "type": "list",
        "items": [
          "Check that display: flex is on the intended parent.",
          "Identify the main axis from flex-direction.",
          "Choose main-axis distribution with justify-content.",
          "Choose cross-axis alignment with align-items.",
          "Inspect item sizes and available space.",
          "Allow wrapping when the layout needs multiple lines.",
          "Use gap for consistent gutters.",
          "Check narrow widths and the logical reading order."
        ]
      },
      {
        "type": "paragraph",
        "text": "The guide gives me a quick reference. Testing one property at a time helps me connect each diagram to the behavior on the page."
      },
     ],
  },
      {
    id: 6,
    mileMarker: 5,
    category: "CSS",
    title: "CSS Grid Guide: Rows, Columns, and Responsive Layouts",
    excerpt:
      "A practical companion to my Grid cheat sheet, covering tracks, placement, alignment, named areas, and responsive article cards.",
    image: blogimagegrid,
    elevation: "400 ft",
    readTime: "7 min read",
    comments: 0,
    featured: false,
    slug: "css-grid-guide",
        "content": [
      {
        "type": "paragraph",
        "text": "A collection of article cards needs consistent columns. A page with a sidebar also needs control over rows and larger content regions. CSS Grid provides tools for both tasks."
      },
      {
        "type": "paragraph",
        "text": "My Grid cheat sheet collects the main properties in one place. This post explains the examples and shows how I can apply them to a blog layout."
      },
      {
        "type": "image",
        "src": gridGuide,
        "alt": "Basecamp Blog CSS Grid cheat sheet covering containers, tracks, spacing, item placement, alignment, named areas, and responsive layouts.",
        "caption": "My CSS Grid cheat sheet, with examples for building two-dimensional layouts."
      },
      {
        "type": "heading",
        "text": "Start with a grid container",
        "id": "grid-container"
      },
      {
        "type": "paragraph",
        "text": "Grid controls rows and columns together. Set display: grid on the parent, then define the tracks that its direct children will occupy."
      },
      {
        "type": "code",
        "code": ".container {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 20px;\n}"
      },
      {
        "type": "paragraph",
        "text": "This creates three flexible columns. Additional items can create new rows automatically. The gap property separates adjacent tracks."
      },
      {
        "type": "heading",
        "text": "Learn the layout vocabulary",
        "id": "grid-terms"
      },
      {
        "type": "list",
        "items": [
          "Container: the parent that establishes the grid.",
          "Item: a direct child participating in the grid layout.",
          "Line: a boundary used to define placement.",
          "Track: the space between two adjacent lines, forming a row or column.",
          "Cell: the intersection of one row and one column.",
          "Area: a rectangular region containing one or more cells."
        ]
      },
      {
        "type": "callout",
        "title": "COUNT LINES, NOT BOXES",
        "text": "Three columns have four column lines. The placement grid-column: 1 / 3 starts at line 1 and ends at line 3. It covers two columns."
      },
      {
        "type": "heading",
        "text": "Define columns and rows",
        "id": "grid-tracks"
      },
      {
        "type": "paragraph",
        "text": "The grid-template-columns property defines explicit column sizes. The grid-template-rows property does the same for rows."
      },
      {
        "type": "code",
        "code": ".container {\n  display: grid;\n  grid-template-columns: 200px 1fr 1fr;\n  grid-template-rows: auto auto;\n  gap: 20px;\n}"
      },
      {
        "type": "paragraph",
        "text": "The first column has a fixed width. The other columns share the remaining space. Automatic rows can accommodate different amounts of content."
      },
      {
        "type": "paragraph",
        "text": "The fr unit represents a share of available space. Track minimum sizes and content can affect the final result, so 1fr is not simply a percentage."
      },
      {
        "type": "paragraph",
        "text": "The repeat function makes repeated sizes easier to read. The minmax function gives a track a minimum and maximum sizing limit."
      },
      {
        "type": "code",
        "code": ".container {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  grid-auto-rows: minmax(100px, auto);\n}"
      },
      {
        "type": "paragraph",
        "text": "Here, implicit rows have a minimum height of 100px and can expand. This helps avoid fixed-height rows that cannot accommodate longer content."
      },
      {
        "type": "heading",
        "text": "Set space between tracks",
        "id": "grid-gap"
      },
      {
        "type": "paragraph",
        "text": "One gap value sets both row and column gutters. Two values set the row gap first and the column gap second."
      },
      {
        "type": "code",
        "code": ".container {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 20px 40px;\n  padding: 20px;\n}"
      },
      {
        "type": "paragraph",
        "text": "Gap separates tracks inside the grid. Padding provides space between the grid and its container edges."
      },
      {
        "type": "heading",
        "text": "Place items using grid lines",
        "id": "grid-placement"
      },
      {
        "type": "paragraph",
        "text": "The grid-column and grid-row properties accept start and end lines. They belong on the item being placed."
      },
      {
        "type": "code",
        "code": "/* First column, spanning the first two rows */\n.item--tall {\n  grid-column: 1 / 2;\n  grid-row: 1 / 3;\n}\n\n/* First two columns and first two rows */\n.item--large {\n  grid-column: 1 / span 2;\n  grid-row: 1 / span 2;\n}"
      },
      {
        "type": "paragraph",
        "text": "These examples are alternative placements. Applying both to different items in the same grid would make their assigned areas overlap."
      },
      {
        "type": "callout",
        "title": "VISUAL ORDER AND READING ORDER",
        "text": "Grid placement can change where content appears without changing the document order. The reading and keyboard sequence should remain logical at every screen size."
      },
      {
        "type": "heading",
        "text": "Align items or align the tracks",
        "id": "grid-alignment"
      },
      {
        "type": "paragraph",
        "text": "Item alignment and track alignment solve different problems. The items properties position content within its assigned grid area."
      },
      {
        "type": "list",
        "items": [
          "justify-items controls item alignment along the inline axis, usually horizontal on an English page.",
          "align-items controls item alignment along the block axis, usually vertical on an English page.",
          "place-items combines align-items and justify-items.",
          "justify-content and align-content distribute the tracks within the container.",
          "place-content combines align-content and justify-content."
        ]
      },
      {
        "type": "code",
        "code": ".container {\n  display: grid;\n  grid-template-columns: repeat(2, 100px);\n  grid-template-rows: repeat(2, 80px);\n  min-height: 300px;\n  gap: 16px;\n  place-items: center;\n  place-content: center;\n}"
      },
      {
        "type": "paragraph",
        "text": "The items sit in the centers of their areas. The group of fixed-size tracks also sits in the container’s center when there is spare space."
      },
      {
        "type": "heading",
        "text": "Describe larger regions with named areas",
        "id": "grid-areas"
      },
      {
        "type": "paragraph",
        "text": "Named areas make a page layout easier to read. Each quoted string describes one row, and repeated names connect cells into a rectangular area."
      },
      {
        "type": "code",
        "code": ".layout {\n  display: grid;\n  grid-template-columns: 200px minmax(0, 1fr);\n  grid-template-areas:\n    \"header header\"\n    \"sidebar content\"\n    \"footer footer\";\n  gap: 24px;\n}\n\n.layout__header { grid-area: header; }\n.layout__sidebar { grid-area: sidebar; }\n.layout__content { grid-area: content; min-width: 0; }\n.layout__footer { grid-area: footer; }\n\n@media (max-width: 700px) {\n  .layout {\n    grid-template-columns: minmax(0, 1fr);\n    grid-template-areas:\n      \"header\"\n      \"sidebar\"\n      \"content\"\n      \"footer\";\n  }\n}"
      },
      {
        "type": "paragraph",
        "text": "Each named component must be a direct child of the layout container. The media query changes the two-column arrangement to a single column."
      },
      {
        "type": "heading",
        "text": "Build an adaptable article grid",
        "id": "responsive-grid"
      },
      {
        "type": "paragraph",
        "text": "A card collection can adapt its column count with repeat, auto-fit, and minmax. The browser fits as many columns as the available width permits."
      },
      {
        "type": "code",
        "code": ".articles {\n  display: grid;\n  grid-template-columns:\n    repeat(auto-fit, minmax(min(100%, 250px), 1fr));\n  gap: 24px;\n}\n\n.articles__card {\n  min-width: 0;\n  overflow-wrap: anywhere;\n}\n\n.articles__card img {\n  display: block;\n  width: 100%;\n  height: auto;\n}"
      },
      {
        "type": "paragraph",
        "text": "The inner min function allows the minimum track size to fit a container narrower than 250px. Cards can expand when more space is available."
      },
      {
        "type": "callout",
        "title": "AUTO-FIT AND AUTO-FILL",
        "text": "Both values calculate how many repeated tracks can fit. auto-fill retains empty tracks. auto-fit collapses empty tracks after placement, allowing occupied flexible tracks to use more space."
      },
      {
        "type": "heading",
        "text": "My Grid review checklist",
        "id": "grid-checklist"
      },
      {
        "type": "list",
        "items": [
          "Identify the container and its direct children.",
          "Decide which columns and rows need explicit sizes.",
          "Use gap for gutters and padding for outer spacing.",
          "Count start and end lines when placing an item.",
          "Check whether alignment should affect items or the tracks.",
          "Test long content and narrow containers.",
          "Confirm that visual placement preserves a sensible reading order."
        ]
      },
      {
        "type": "paragraph",
        "text": "The cheat sheet gives me a visual reference. Building a small layout and changing one rule at a time helps me understand what each property controls."
      },
      {
        "type": "heading",
        "text": "Further reading",
        "id": "grid-reference"
      },
      {
        "type": "paragraph",
        "text": "Reference: CSS-Tricks, A Complete Guide to CSS Grid Layout. https://css-tricks.com/complete-guide-css-grid-layout/"
      },
      {
        "type": "paragraph",
        "text": "Technical reference: W3C CSS Grid Layout Module. https://www.w3.org/TR/css-grid/"
      }
    ]
  },

      {
    id: 7,
    mileMarker: 6,
    category: "CSS",
    title: "CSS Units: What to Use and When",
    excerpt:
      "A concise reference for CSS sizing units, their best applications, and practical examples for responsive layouts",
    image: blogimageresponsive,
    elevation: "500 ft",
    readTime: "6 min read",
    comments: 0,
    featured: false,
    slug: "responsive-css-units",
"content": [
      {
        "type": "paragraph",
        "text": "A responsive layout needs sizes that follow the right reference: text, a container, or the viewport. Choosing a unit starts with deciding what should control the size."
      },
      {
        "type": "callout",
        "title": "MY STARTING POINT",
        "text": "Use rem for text and consistent spacing, em for component padding, % for fluid widths, fr for Grid, and px for fine borders."
      },
      {
        "type": "heading",
        "text": "CSS sizing units at a glance",
        "id": "css-unit-table"
      },
      {
        "type": "paragraph",
        "text": "This table covers sizing units and families, including less common options for reference. CSS also has units for time, angles, and resolution; those serve different tasks."
      },
      {
        "type": "table",
        "caption": "CSS sizing units: reference, practical use, and example",
        "headers": [
          "Unit",
          "Relative to",
          "Best applications",
          "How to use"
        ],
        "rows": [
          [
            "px",
            "CSS reference pixel",
            "Borders and precise details",
            "border: 1px solid;"
          ],
          [
            "rem",
            "Root font size",
            "Consistent text and spacing",
            "font-size: 1.125rem;"
          ],
          [
            "em",
            "Element font size; parent size for font-size",
            "Spacing tied to component text",
            "padding: 0.75em 1.25em;"
          ],
          [
            "%",
            "Property-dependent reference; width usually uses the containing block",
            "Fluid widths and images",
            "width: 100%;"
          ],
          [
            "fr",
            "Share of available grid space",
            "Flexible grid tracks",
            "grid-template-columns: 1fr 2fr;"
          ],
          [
            "ch",
            "Advance width of the font’s 0 glyph",
            "Approximate reading measure",
            "max-width: 65ch;"
          ],
          [
            "lh / rlh",
            "Element / root line height",
            "Spacing aligned with text rhythm",
            "margin-block-end: 1lh;"
          ],
          [
            "vw / vh",
            "1% of large viewport width / height",
            "Viewport-based dimensions",
            "width: 50vw;"
          ],
          [
            "vi / vb",
            "1% of large viewport inline / block size",
            "Layouts that follow writing mode",
            "padding-inline: 3vi;"
          ],
          [
            "vmin / vmax",
            "1% of smaller / larger viewport dimension",
            "Shapes scaled to the viewport",
            "width: 30vmin;"
          ],
          [
            "svw / svh",
            "1% of small viewport width / height",
            "Sections that fit with browser controls visible",
            "min-height: 100svh;"
          ],
          [
            "lvw / lvh",
            "1% of large viewport width / height",
            "Sections sized with browser controls retracted",
            "min-height: 100lvh;"
          ],
          [
            "dvw / dvh",
            "1% of dynamic viewport width / height",
            "Sections tracking changing browser controls",
            "min-height: 100dvh;"
          ],
          [
            "svi, svb, svmin, svmax",
            "Small viewport logical axes or smaller/larger dimension",
            "Writing-mode-aware or proportional sizing",
            "min-block-size: 100svb;"
          ],
          [
            "lvi, lvb, lvmin, lvmax",
            "Large viewport logical axes or smaller/larger dimension",
            "Sizing against the large viewport",
            "min-block-size: 100lvb;"
          ],
          [
            "dvi, dvb, dvmin, dvmax",
            "Dynamic viewport logical axes or smaller/larger dimension",
            "Sizing that follows viewport changes",
            "min-block-size: 100dvb;"
          ],
          [
            "cqw / cqh",
            "1% of eligible query container width / height",
            "Component dimensions",
            "padding: 2cqw;"
          ],
          [
            "cqi / cqb",
            "1% of eligible query container inline / block size",
            "Component sizing that follows writing mode",
            "padding-inline: 3cqi;"
          ],
          [
            "cqmin / cqmax",
            "Smaller / larger of cqi and cqb",
            "Proportional component details",
            "border-radius: 2cqmin;"
          ],
          [
            "ex / cap / ic",
            "Font x-height / cap height / ideographic advance",
            "Specialized typography",
            "height: 1cap;"
          ],
          [
            "rex / rcap / rch / ric",
            "Corresponding metric of the root font",
            "Root-based typographic alignment",
            "max-width: 60rch;"
          ],
          [
            "in / cm / mm / Q / pt / pc",
            "Absolute lengths; 1in = 96px = 72pt",
            "Print dimensions and typography",
            "@media print { body { font-size: 11pt; } }"
          ]
        ]
      },
      {
        "type": "heading",
        "text": "Combine units for fluid sizing",
        "id": "fluid-unit-example"
      },
      {
        "type": "paragraph",
        "text": "clamp(), min(), max(), and calc() are functions, not units. They combine or constrain values. A fluid heading can use rem bounds with a viewport-based preferred size."
      },
      {
        "type": "code",
        "code": "html { font-size: 100%; }\n\nh1 {\n  font-size: clamp(2rem, 1.5rem + 2vw, 3.5rem);\n}\n\n.article {\n  width: min(100% - 2rem, 65ch);\n  margin-inline: auto;\n}\n\n.cards {\n  display: grid;\n  grid-template-columns:\n    repeat(auto-fit, minmax(min(100%, 16rem), 1fr));\n  gap: 1.5rem;\n}"
      },
      {
        "type": "heading",
        "text": "Three details worth checking",
        "id": "unit-checks"
      },
      {
        "type": "list",
        "items": [
          "rem follows the root font size, not the viewport. Keeping the root at 100% lets it follow the browser’s default text size.",
          "A CSS pixel is not necessarily a device pixel. Pixel-sized content still responds to page zoom. Test text resizing and zoom with every unit choice.",
          "Container units need an eligible query container for the relevant axis. Use container-type: inline-size for cqi-based sizing; cqh needs a container eligible for height queries."
        ]
      },
      {
        "type": "code",
        "code": ".card-wrapper {\n  container-type: inline-size;\n}\n\n.card__title {\n  font-size: clamp(1.25rem, 1rem + 2cqi, 2rem);\n}"
      },
      {
        "type": "callout",
        "title": "TEST THE RESULT",
        "text": "ch is an approximate measure, not an exact character count. Viewport height changes can move content. Check narrow layouts, long text, browser controls, and zoom before settling on a value."
      },
      {
        "type": "heading",
        "text": "Reading references",
        "id": "units-references"
      },
      {
        "type": "paragraph",
        "text": "Full Scale — The Best CSS Unit for Responsive Web Design — https://fullscale.io/blog/best-css-unit-for-responsive-web-design/"
      },
      {
        "type": "paragraph",
        "text": "Joan Ayebola — Responsive Units in CSS — https://dev.to/joanayebola/responsive-units-in-css-4fmk"
      },
      {
        "type": "paragraph",
        "text": "Frontend tools — CSS Units for Responsive Design in 2025 — https://dev.to/frontendtoolstech/the-ultimate-guide-to-css-units-for-responsive-design-in-2025-3k36"
      }
    ]
  },
  {
    id: 8,
    mileMarker: 7,
    category: "JAVASCRIPT",
    title: "JavaScript Foundations: From Variables to Interactive Pages",
    excerpt:
      "A review of Module 4: variables, functions, arrays, the DOM, promises, and a practical approach to solving problems.",
    image: blogPostImage2,
    elevation: "600 ft",
    readTime: "6 min read",
    comments: 0,
    featured: false,
    slug: "javascript-recap",
    content: [
      {
        type: "paragraph",
        text: "A search field needs to do more than appear on a page. It needs to read a value, find matching records, and show the results.",
      },
      {
        type: "paragraph",
        text: "Module 4 of Front End Simplified covered the JavaScript concepts behind this kind of interaction. These notes connect the individual tools to a larger task.",
      },
      {
        type: "paragraph",
        text: "The module moved from values and variables to functions, collections, page updates, and asynchronous data. It also covered how to approach unfamiliar problems.",
      },
      {
        type: "callout",
        title: "MODULE AT A GLANCE",
        text: "Values and variables; conditionals and loops; functions; arrays and objects; the DOM and events; promises; and problem solving through small, testable steps.",
      },
      {
        type: "heading",
        text: "Giving values useful names",
        id: "values-variables",
      },
      {
        type: "paragraph",
        text: "JavaScript works with different types of values. This module introduced strings, numbers, booleans, null, and undefined.",
      },
      {
        type: "paragraph",
        text: "A string holds text. A number supports calculations. A boolean represents true or false. Variables give these values names that other code can use.",
      },
      {
        type: "paragraph",
        text: "I can use const when a variable will not be reassigned. When reassignment is necessary, let allows the variable to receive another value.",
      },
      {
        type: "paragraph",
        text: "This distinction concerns reassignment. An array or object stored in a const variable can still have its contents changed.",
      },
      {
        type: "paragraph",
        text: 'Comparisons also need care. The strict equality operator, ===, compares without converting the operands to another type. The string "1" and the number 1 are not strictly equal.',
      },
      {
        type: "heading",
        text: "Choosing a path and repeating work",
        id: "conditionals-loops",
      },
      {
        type: "paragraph",
        text: "Conditionals let a program choose what happens next. An if statement checks a condition, and an else branch handles the alternative.",
      },
      {
        type: "paragraph",
        text: "An if / else if chain runs the first matching branch. The order matters when more than one condition could be true.",
      },
      {
        type: "paragraph",
        text: "Logical operators combine checks. For boolean conditions, && requires both checks to pass. The || operator requires at least one to pass.",
      },
      {
        type: "paragraph",
        text: "Loops handle repeated work. A typical for loop sets an initial value, checks a condition, and updates the value after each pass.",
      },
      {
        type: "paragraph",
        text: "Using an array’s length helps a loop adapt to the collection. It also avoids a fixed limit that becomes incorrect when the data changes.",
      },
      {
        type: "paragraph",
        text: "The FizzBuzz exercise combines these ideas. It uses repetition, remainder calculations, and conditions that check shared multiples before individual multiples.",
      },
      {
        type: "heading",
        text: "Making functions return useful results",
        id: "functions",
      },
      {
        type: "paragraph",
        text: "Functions group reusable behavior. Parameters name the inputs in the definition. Arguments are the values supplied when the function is called.",
      },
      {
        type: "paragraph",
        text: "For example, a temperature conversion function can accept Celsius and return Fahrenheit. The same function can handle different inputs.",
      },
      {
        type: "paragraph",
        text: "The return statement sends a result back to the calling code. It also ends that execution of the function.",
      },
      {
        type: "callout",
        title: "RETURN OR LOG?",
        text: "console.log displays information for inspection. return gives a value back to the caller. If another calculation needs the result, displaying it in the console is not enough.",
      },
      {
        type: "paragraph",
        text: "Defining a function does not run its body. The function needs a call. Both function declarations and arrow functions can provide reusable behavior.",
      },
      {
        type: "heading",
        text: "Working with arrays and objects",
        id: "arrays-objects",
      },
      {
        type: "paragraph",
        text: "Arrays store ordered collections. Their indexes start at zero, so the final item is at array.length - 1.",
      },
      {
        type: "paragraph",
        text: "Objects group related values under property names. A blog post can have a title, category, slug, and image. An array can hold multiple post objects.",
      },
      {
        type: "paragraph",
        text: "The push method adds an item to an array and changes that array. The filter and map methods create new arrays for different purposes.",
      },
      {
        type: "paragraph",
        text: "A filter callback decides which items to keep. A map callback determines the value that each item becomes.",
      },
      {
        type: "callout",
        title: "FILTER AND MAP",
        text: "For a blog category view, filter can select posts in the CSS category. Then map can turn the selected posts into titles for display. Selection and transformation are separate steps.",
      },
      {
        type: "paragraph",
        text: "Reading the data structure comes first. In users[0].email, users[0] selects the first array item. The .email access reads a property from that item.",
      },
      {
        type: "heading",
        text: "Connecting JavaScript to the page",
        id: "dom-events",
      },
      {
        type: "paragraph",
        text: "The Document Object Model, or DOM, represents the page as objects that JavaScript can access. A selector gives code a reference to an element.",
      },
      {
        type: "paragraph",
        text: "The getElementById method accepts an ID without a # prefix. The querySelector method accepts CSS selector syntax, such as .title or #introduction.",
      },
      {
        type: "paragraph",
        text: "A selector can return null when no matching element exists. Script timing matters too: the element must exist when the selection runs.",
      },
      {
        type: "paragraph",
        text: "A deferred script can wait until the HTML has been parsed. This helps code access the elements it needs.",
      },
      {
        type: "paragraph",
        text: "Events connect user actions to functions. A button can call a function that toggles a theme class through classList.toggle.",
      },
      {
        type: "paragraph",
        text: "Keeping the visual rules in CSS makes that change easier to manage. JavaScript changes the class, and CSS defines its appearance.",
      },
      {
        type: "heading",
        text: "Waiting for data with promises",
        id: "promises",
      },
      {
        type: "paragraph",
        text: "Data from a server does not arrive immediately. A promise represents an operation that may complete later or fail.",
      },
      {
        type: "paragraph",
        text: "The fetch function returns a promise. Reading a response as JSON also returns a promise, which explains the two awaits in the module’s example.",
      },
      {
        type: "paragraph",
        text: "Inside an async function, await pauses that function until the awaited promise settles. Other work can continue while it waits.",
      },
      {
        type: "paragraph",
        text: "The .then method provides another way to handle fulfillment. With async and await, try/catch can handle errors thrown during the operation.",
      },
      {
        type: "callout",
        title: "DATA HAS MORE THAN ONE STATE",
        text: "A user directory needs a loading message while data is requested, results after success, and an error message after failure. A successful search can also have no matches.",
      },
      {
        type: "heading",
        text: "Breaking a problem into smaller steps",
        id: "problem-solving",
      },
      {
        type: "paragraph",
        text: "The challenge sections moved from simple calculations to nested collections. The same preparation applies at each level: identify the input and required output.",
      },
      {
        type: "paragraph",
        text: "Tracing one example by hand makes the intermediate steps visible. Pseudocode can describe those steps before JavaScript syntax becomes a distraction.",
      },
      {
        type: "paragraph",
        text: "A useful test includes ordinary inputs and boundary cases. For arrays, these can include an empty collection, duplicate values, or no matching item.",
      },
      {
        type: "paragraph",
        text: "Helper functions and early returns can reduce complexity. A readable solution is easier to inspect when each step has a clear purpose.",
      },
      {
        type: "paragraph",
        text: "The module also emphasized active practice. Predicting a result, running the code, and explaining the output provide more feedback than watching alone.",
      },
      {
        type: "heading",
        text: "Bringing it together in a user directory",
        id: "user-directory",
      },
      {
        type: "paragraph",
        text: "The final challenge combines these concepts in a small user directory. It requests records, stores them as objects, and displays the results.",
      },
      {
        type: "paragraph",
        text: "A search input filters the collection by name. A rendering step turns the selected records into content on the page.",
      },
      {
        type: "paragraph",
        text: "A theme button adds another interaction. Loading, error, and empty states make the interface respond clearly to different outcomes.",
      },
      {
        type: "callout",
        title: "TRAIL NOTE",
        text: "The data flow gives the project a clear structure: request the records, select the matches, prepare the display, and update the page.",
      },
      {
        type: "paragraph",
        text: "This module gives me a reference for those steps. My next practice goal is to explain what each function receives, changes, and returns.",
      },
    ],
  },
  {
    id: 9,
    mileMarker: 8,
    category: "JAVASCRIPT",
    title: "5 JavaScript Concepts I Struggled With",
    excerpt:
      "The JavaScript concepts that tripped me up—and the explanations and practice exercises that finally helped them make sense.",
    image: bloglandscapeimage1,
    elevation: "700 ft",
    readTime: "6 min read",
    comments: 0,
    featured: false,
    slug: "javascript-concepts-i-struggled-with",
  },
  {
  id: 10,
  mileMarker: 9,
  category: "REACT",
  title: "Building a Search Engine Clone with React",
  excerpt:
    "How a search engine clone helped me connect React components, state, routing, API requests, and styling in one project.",
  image: blogimagenewblocks,
  imageAlt: "React search results on a desktop monitor in a cozy cabin overlooking Alaskan mountains.",
  elevation: "800 ft",
  readTime: "5 MIN READ",
  comments: 0,
  featured: false,
  date: "October 25, 2026",
  slug: "building-a-search-engine-clone-with-react",
  content: [
    {
      type: "paragraph",
      text: "Learning individual React concepts is one thing. Connecting them in a working project is another.",
    },
    {
      type: "paragraph",
      text: "For this project, I followed a tutorial to build a search engine clone with React. Then I worked through the styling, behavior, and deployment needed to make it my own portfolio project.",
    },
    {
      type: "paragraph",
      text: "The goal was to practice building a familiar interface while learning how a React app requests and displays information.",
    },
    {
      type: "heading",
      text: "Breaking the Interface into Components",
      id: "breaking-the-interface-into-components",
    },
    {
      type: "paragraph",
      text: "One of my first lessons was how to divide the interface into smaller pieces.",
    },
    {
      type: "paragraph",
      text: "A search input has a different job from a results page. Keeping these pieces in separate components makes the code easier to read and update.",
    },
    {
      type: "paragraph",
      text: "This helped me understand why React uses components: each piece can focus on one part of the interface.",
    },
    {
      type: "heading",
      text: "Connecting the Search Input to State",
      id: "connecting-the-search-input-to-state",
    },
    {
      type: "paragraph",
      text: "The search field gave me practice with state and events.",
    },
    {
      type: "paragraph",
      text: "With a controlled input, React state stores the text in the field. An onChange handler updates that state as the user types.",
    },
    {
      type: "paragraph",
      text: "The basic pattern looks like this:",
    },
    {
      type: "code",
      code: `const [searchTerm, setSearchTerm] = useState("");

<input
  value={searchTerm}
  onChange={(event) => setSearchTerm(event.target.value)}
/>`,
    },
    {
      type: "paragraph",
      text: "The input displays searchTerm. When the user types, setSearchTerm updates it, and React renders the new value.",
    },
    {
      type: "heading",
      text: "Using the URL to Represent a Search",
      id: "using-the-url-to-represent-a-search",
    },
    {
      type: "paragraph",
      text: "Submitting a search also helped me understand routing and URL query parameters.",
    },
    {
      type: "paragraph",
      text: "A URL can hold information about what the user wants to see. For example:",
    },
    {
      type: "code",
      code: "/search?q=react",
    },
    {
      type: "paragraph",
      text: "Here, q holds the search term.",
    },
    {
      type: "paragraph",
      text: "The results page can read that value and use it to request results. This also makes a search URL useful when someone refreshes the page or shares the link.",
    },
    {
      type: "heading",
      text: "Requesting and Displaying Results",
      id: "requesting-and-displaying-results",
    },
    {
      type: "paragraph",
      text: "The project connected the interface to a search API.",
    },
    {
      type: "paragraph",
      text: "An API lets an application request information from another service. My app handles the interface, while the search service supplies the result data.",
    },
    {
      type: "paragraph",
      text: "The flow is:",
    },
    {
      type: "list",
      items: [
        "1. The user submits a query.",
        "2. The app requests results.",
        "3. The service returns data.",
        "4. React displays that data.",
      ],
    },
    {
      type: "paragraph",
      text: "Because the request takes time, the interface also needs to account for loading, errors, and searches with no results.",
    },
    {
      type: "paragraph",
      text: "This helped me think beyond the successful response. A useful interface should explain what is happening when the data is still loading or something goes wrong.",
    },
    {
      type: "heading",
      text: "Learning Material UI and Emotion",
      id: "learning-material-ui-and-emotion",
    },
    {
      type: "paragraph",
      text: "This project introduced me to Material UI and a different approach to styling.",
    },
    {
      type: "paragraph",
      text: "I was used to writing styles in separate CSS files. In this project, I used MUI’s styled() utility to customize components inside JavaScript.",
    },
    {
      type: "paragraph",
      text: "At first, I confused this with the separate styled-components library because the syntax looked similar. I learned that MUI’s default styling engine is Emotion.",
    },
    {
      type: "paragraph",
      text: "I also learned that a component’s API means the interface it provides to developers. That includes props for its behavior and appearance—not just styling.",
    },
    {
      type: "heading",
      text: "Understanding When to Use an Effect",
      id: "understanding-when-to-use-an-effect",
    },
    {
      type: "paragraph",
      text: "One challenge involved keeping the search input connected to the query in the URL.",
    },
    {
      type: "paragraph",
      text: "I encountered an ESLint warning about calling a state setter directly inside an effect. That pushed me to think more carefully about where a value should come from.",
    },
    {
      type: "paragraph",
      text: "If information already exists in the URL, storing another copy in state can create extra synchronization work.",
    },
    {
      type: "paragraph",
      text: "My takeaway was to ask two questions:",
    },
    {
      type: "list",
      items: [
        "Does this value need its own state?",
        "Am I using an effect to synchronize with something outside React?",
      ],
    },
    {
      type: "paragraph",
      text: "I am still building my understanding of effects, but this gave me a clearer reason to use them.",
    },
    {
      type: "heading",
      text: "Preparing the Project for My Portfolio",
      id: "preparing-the-project-for-my-portfolio",
    },
    {
      type: "paragraph",
      text: "Getting the app online was another part of the learning process. I used GitHub for the code and Vercel for the live deployment.",
    },
    {
      type: "paragraph",
      text: "I also worked on the details around the application, including replacing the default Vite README with information about the project.",
    },
    {
      type: "paragraph",
      text: "A portfolio project needs more than a working screen. Someone visiting the repository should be able to understand what it does, how to run it, and what its limitations are.",
    },
    {
      type: "heading",
      text: "What I’m Taking Forward",
      id: "what-im-taking-forward",
    },
    {
      type: "paragraph",
      text: "This project helped me connect components, state, routing, API requests, and styling in one application.",
    },
    {
      type: "paragraph",
      text: "It also reminded me that following a tutorial is a starting point. Working through warnings, asking why the code works, and reviewing the finished behavior are where I build a stronger understanding.",
    },
    {
      type: "paragraph",
      text: "My next goal is to keep practicing these patterns until I can make more of those decisions independently.",
    },
    {
      type: "paragraph",
      text: (
        <>
          <a href="https://my-search-engine-clone.vercel.app/">
            Try the live project
          </a>
          {" · "}
          <a href="https://github.com/cassiebezick/my-search-engine-clone">
            View the code on GitHub
          </a>
        </>
      ),
    },
  ],
},
{
  id: 11,
  mileMarker: 10,
  category: "REACT",
  title: "Starting a React Project with Vite, Git, and GitHub",
  excerpt:
    "Prepare your next React project with a step-by-step guide to Vite, local development, Git commits, and connecting to GitHub.",
  image: blogimagereact2,
  imageAlt: "React project setup guide cover",
  elevation: "900 ft",
  readTime: "6 MIN READ",
  comments: 0,
  featured: false,
  date: "October 25, 2026",
  slug: "starting-react-project-vite-git-github",
  content: [
    {
      type: "paragraph",
      text: "Every project needs a starting point. For a React app, that means creating the project files, running the app locally, and setting up version control.",
    },
    {
      type: "paragraph",
      text: "This guide walks through that setup using Vite, Git, and GitHub. Think of it as preparing your basecamp before you start building.",
    },
    {
      type: "heading",
      text: "Understanding the Tools",
      id: "understanding-the-tools",
    },
    {
      type: "paragraph",
      text: "Each tool has a different job:",
    },
    {
      type: "list",
      items: [
        "React helps you build an interface with reusable components.",
        "Vite creates the starter project and runs a local development server.",
        "Git records changes to your code on your computer.",
        "GitHub hosts your Git repository online so you can share your work.",
      ],
    },
    {
      type: "paragraph",
      text: "Before you begin, install Node.js and Git, create a GitHub account, and open VS Code.",
    },
    {
      type: "heading",
      text: "1. Create Your React Project",
      id: "create-react-project",
    },
    {
      type: "paragraph",
      text: "Open the folder where you keep your projects in VS Code. Then select Terminal → New Terminal.",
    },
    {
      type: "code",
      code: "npm create vite@latest my-react-project -- --template react",
    },
    {
      type: "paragraph",
      text: "Replace my-react-project with your project name. Lowercase letters and hyphens make names easy to read.",
    },
    {
      type: "paragraph",
      text: "The --template react option tells Vite to create a React project using JavaScript.",
    },
    {
      type: "heading",
      text: "2. Install the Project Dependencies",
      id: "install-dependencies",
    },
    {
      type: "paragraph",
      text: "Move into the new project folder:",
    },
    {
      type: "code",
      code: "cd my-react-project",
    },
    {
      type: "paragraph",
      text: "Then install its dependencies:",
    },
    {
      type: "code",
      code: "npm install",
    },
    {
      type: "paragraph",
      text: "Dependencies are packages your project needs to work. This command downloads the packages listed in package.json.",
    },
    {
      type: "paragraph",
      text: "Open your new project folder in VS Code:",
    },
    {
      type: "code",
      code: "code .",
    },
    {
      type: "paragraph",
      text: "You can also open it through File → Open Folder.",
    },
    {
      type: "heading",
      text: "3. Run the App Locally",
      id: "run-app-locally",
    },
    {
      type: "paragraph",
      text: "Start the development server:",
    },
    {
      type: "code",
      code: "npm run dev",
    },
    {
      type: "paragraph",
      text: "Your terminal will display a local URL. Open that address in your browser to see your app.",
    },
    {
      type: "paragraph",
      text: "As you edit and save your code, Vite updates the browser so you can see your changes.",
    },
    {
      type: "callout",
      title: "KEEP YOUR SERVER RUNNING",
      text: "Keep the terminal running while you work. Press Ctrl + C to stop the server. To use Git while the server runs, open a second terminal.",
    },
    {
      type: "heading",
      text: "4. Initialize Git",
      id: "initialize-git",
    },
    {
      type: "paragraph",
      text: "Make sure your terminal is inside your project folder. Then run:",
    },
    {
      type: "code",
      code: "git init",
    },
    {
      type: "paragraph",
      text: "This creates a Git repository for your project. Next, name your main branch:",
    },
    {
      type: "code",
      code: "git branch -M main",
    },
    {
      type: "paragraph",
      text: "A branch is a line of development in your repository. For this setup, main will hold your project's primary history.",
    },
    {
      type: "subheading",
      text: "Check Your .gitignore",
    },
    {
      type: "paragraph",
      text: "Vite includes a .gitignore file. It tells Git which files and folders to leave out of version control, including node_modules and dist.",
    },
    {
      type: "paragraph",
      text: "If you use environment files, add these lines to .gitignore before committing:",
    },
    {
      type: "code",
      code: ".env\n.env.*\n!.env.example",
    },
    {
      type: "paragraph",
      text: "This excludes local environment files while allowing an example file with placeholder values.",
    },
    {
      type: "callout",
      title: "KEEP PRIVATE API KEYS ON A BACKEND",
      text: "Values used in browser-side React code, including VITE_ environment variables, can be visible to visitors. Adding an environment file to .gitignore does not make values included in your app private.",
    },
    {
      type: "heading",
      text: "5. Create Your First Commit",
      id: "first-commit",
    },
    {
      type: "paragraph",
      text: "Check your repository's status:",
    },
    {
      type: "code",
      code: "git status",
    },
    {
      type: "paragraph",
      text: "Review the files, then stage them:",
    },
    {
      type: "code",
      code: "git add .",
    },
    {
      type: "paragraph",
      text: "Staging selects the changes you want to include in your next commit. Create your first commit:",
    },
    {
      type: "code",
      code: 'git commit -m "Initial React project setup"',
    },
    {
      type: "paragraph",
      text: "A commit records a version of your project. Its message should explain what changed.",
    },
    {
      type: "paragraph",
      text: "If Git asks for your identity, run these commands with your own information:",
    },
    {
      type: "code",
      code: 'git config --global user.name "Your Name"\ngit config --global user.email "your-email@example.com"',
    },
    {
      type: "paragraph",
      text: "Then run the commit command again. You can use your GitHub email or GitHub-provided private email.",
    },
    {
      type: "heading",
      text: "6. Create a GitHub Repository",
      id: "create-github-repository",
    },
    {
      type: "paragraph",
      text: "On GitHub, follow these steps to create a new repository:",
    },
    {
      type: "list",
      items: [
        "Step 1: Click + → New repository.",
        "Step 2: Enter your repository name.",
        "Step 3: Choose Public or Private.",
        "Step 4: Leave the README, .gitignore, and license options unchecked.",
        "Step 5: Click Create repository.",
      ],
    },
    {
      type: "paragraph",
      text: "Starting with an empty repository keeps the first connection straightforward because your local project already contains files.",
    },
    {
      type: "heading",
      text: "7. Connect Your Project to GitHub",
      id: "connect-to-github",
    },
    {
      type: "paragraph",
      text: "Copy your repository's HTTPS URL. In your terminal, run:",
    },
    {
      type: "code",
      code: "git remote add origin https://github.com/YOUR-USERNAME/my-react-project.git",
    },
    {
      type: "paragraph",
      text: "Replace the username and repository name with your own. origin is the name Git uses for this remote repository.",
    },
    {
      type: "paragraph",
      text: "Upload your first commit:",
    },
    {
      type: "code",
      code: "git push -u origin main",
    },
    {
      type: "paragraph",
      text: "The -u option connects your local branch to the remote branch so future uploads can use git push.",
    },
    {
      type: "paragraph",
      text: "Complete any GitHub sign-in prompt, then refresh your repository page. Your project files should now appear.",
    },
    {
      type: "heading",
      text: "8. Record Future Mile Markers",
      id: "future-mile-markers",
    },
    {
      type: "paragraph",
      text: "After you edit and save your files, use this workflow:",
    },
    {
      type: "code",
      code: 'git status\ngit add .\ngit commit -m "Describe your changes"\ngit push',
    },
    {
      type: "paragraph",
      text: "These steps serve different purposes:",
    },
    {
      type: "list",
      items: [
        "Save: Update a file on your computer.",
        "Stage: Select changes for a commit.",
        "Commit: Record a version locally.",
        "Push: Upload your commits to GitHub.",
      ],
    },
    {
      type: "paragraph",
      text: 'Use a clear commit message, such as "Add responsive navigation" or "Fix search form spacing", so your history is useful later.',
    },
    {
      type: "heading",
      text: "The Trail Ahead",
      id: "trail-ahead",
    },
    {
      type: "paragraph",
      text: "Your React project now has a local development server and a version history backed up on GitHub.",
    },
    {
      type: "paragraph",
      text: "The next step is to replace the starter screen with your own components, styles, and features. Make a small change, check it in the browser, and commit it when it works.",
    },
    {
      type: "callout",
      title: "PUBLISHING YOUR PROJECT",
      text: "Uploading code to GitHub does not automatically publish a live website. When your app is ready to share, you can set up hosting through a service such as Vercel or GitHub Pages.",
    },
  ],
},
{
  id: 12,
  mileMarker: 11,
  category: "REACT",
  title: "Building a YouTube Clone with React: Connecting the Pieces",
  excerpt: "Lessons from building a YouTube-inspired app: components, live API data, routing, dependent requests, and debugging small mistakes.",
  image: blogimagereact2,
  imageAlt: "React project cover image",
  elevation: "1,000 ft",
  readTime: "5 MIN READ",
  comments: 0,
  featured: false,
  date: "October 27, 2026",
  slug: "building-youtube-clone-with-react",
  content: [
    {
      type: "paragraph",
      text: "After building my search engine clone, I wanted more practice working with React and live API data. For this project, I followed a GreatStack tutorial to create a YouTube-inspired application using React and the YouTube Data API."
    },
    {
      type: "paragraph",
      text: "The project brought several concepts together: reusable components, state, effects, routing, and API requests. It also gave me practice debugging how those pieces connect."
    },
    {
      type: "heading",
      text: "Breaking the Interface into Components",
      id: "breaking-the-interface-into-components"
    },
    {
      type: "paragraph",
      text: "A video page has several parts, each with a different job. Separating them into components helped me understand the structure of the application:"
    },
    {
      type: "list",
      items: [
        "Navbar: displays the top navigation.",
        "Sidebar: lets users select a video category.",
        "Feed: displays video cards from the API.",
        "PlayVideo: displays the selected video, its details, and comments.",
        "Recommended: displays additional popular videos in the same category."
      ]
    },
    {
      type: "paragraph",
      text: "This made the code easier to navigate. When something wasn’t displaying correctly, I had a clearer idea of where to start looking."
    },
    {
      type: "heading",
      text: "Displaying Live API Data",
      id: "displaying-live-api-data"
    },
    {
      type: "paragraph",
      text: "The YouTube Data API provides information about videos, channels, and comments. Rather than writing every title, image, and view count directly into my JSX, I could request that information and use it to build the interface."
    },
    {
      type: "paragraph",
      text: "One lesson was learning to follow the structure of an API response. For example, after storing an individual video in state, its title was available through:"
    },
    {
      type: "code",
      code: "apiData.snippet.title"
    },
    {
      type: "paragraph",
      text: "Understanding that path helped me connect the JSON response to what appeared on the page."
    },
    {
      type: "heading",
      text: "Understanding State and Loading",
      id: "understanding-state-and-loading"
    },
    {
      type: "paragraph",
      text: "API data doesn’t arrive immediately. My component renders before the request finishes, so I needed to account for data that wasn’t available yet."
    },
    {
      type: "paragraph",
      text: "I started my video state with:"
    },
    {
      type: "code",
      code: "const [apiData, setApiData] = useState(null);"
    },
    {
      type: "paragraph",
      text: "Once the request finished, updating that state caused React to render again with the video details."
    },
    {
      type: "paragraph",
      text: "This helped me understand why conditional rendering matters. A component needs something to display while it waits, and it shouldn’t try to read properties from null."
    },
    {
      type: "heading",
      text: "Connecting Requests That Depend on Each Other",
      id: "connecting-dependent-requests"
    },
    {
      type: "paragraph",
      text: "The channel profile image taught me an especially useful lesson about the order of requests."
    },
    {
      type: "paragraph",
      text: "To fetch the channel details, I first needed the channel ID from the video response. That meant the channel request had to wait until the video data was available."
    },
    {
      type: "code",
      code: "useEffect(() => {\n  if (apiData) {\n    fetchOtherData();\n  }\n}, [apiData]);"
    },
    {
      type: "paragraph",
      text: "The condition prevents the request from running before the required data exists. This example focuses on that guard; a complete effect also needs to account for the function and values it uses in its dependencies."
    },
    {
      type: "paragraph",
      text: "This made effects feel more practical to me: they help synchronize the component with information outside React, but I still need to think carefully about when they run."
    },
    {
      type: "heading",
      text: "Using URL Parameters",
      id: "using-url-parameters"
    },
    {
      type: "paragraph",
      text: "React Router allowed each video to have its own page without creating a separate component for every video."
    },
    {
      type: "paragraph",
      text: "The route included a video ID:"
    },
    {
      type: "code",
      code: "/video/:categoryId/:videoId"
    },
    {
      type: "paragraph",
      text: "Inside the video component, I could read that value with:"
    },
    {
      type: "code",
      code: "const { videoId } = useParams();"
    },
    {
      type: "paragraph",
      text: "That ID connected the selected video card to both the embedded player and the request for video details."
    },
    {
      type: "paragraph",
      text: "I also learned why dependencies matter. Including videoId in an effect’s dependency array lets the component request new details when the selected video changes."
    },
    {
      type: "heading",
      text: "Debugging Small Mistakes",
      id: "debugging-small-mistakes"
    },
    {
      type: "paragraph",
      text: "Some of my biggest learning moments came from small errors."
    },
    {
      type: "paragraph",
      text: "An extra closing brace in a request URL changed the video ID being sent to Google. A capitalization difference between setCHannelData and setChannelData prevented channel state from updating."
    },
    {
      type: "paragraph",
      text: "These issues reminded me that debugging often means checking the details:"
    },
    {
      type: "list",
      items: [
        "Is the request URL correct?",
        "Do variable names match exactly?",
        "Has the data loaded yet?",
        "Does the response contain the information I expected?"
      ]
    },
    {
      type: "paragraph",
      text: "I’m learning to trace the path from the request to state and then to the JSX, instead of only looking at the part of the page that appears broken."
    },
    {
      type: "heading",
      text: "Working with API Limits",
      id: "working-with-api-limits"
    },
    {
      type: "paragraph",
      text: "I also encountered a quotaExceeded response from Google."
    },
    {
      type: "paragraph",
      text: "That introduced another part of working with APIs: a request can fail because of a service limit, even when the application code is otherwise correct."
    },
    {
      type: "paragraph",
      text: "It showed me why loading states and error handling deserve attention. An application needs to account for unsuccessful requests as well as successful ones."
    },
    {
      type: "heading",
      text: "What I Want to Improve Next",
      id: "what-i-want-to-improve-next"
    },
    {
      type: "paragraph",
      text: "The tutorial gave me a working foundation, along with several opportunities to keep practicing."
    },
    {
      type: "paragraph",
      text: "My next improvements include working search, clearer loading and error messages, better accessibility, and cleaning up unused tutorial code. Some controls are still visual placeholders, so there’s also room to make the interface more functional."
    },
    {
      type: "paragraph",
      text: "Building this project helped me see how React concepts work together in a larger application. I’m becoming more comfortable following data through components—and understanding where to look when something doesn’t behave as expected."
    }
  ]
},


{
  id: 13,
  mileMarker: 12,
  category: "REACT",
  title: "Starting a Twitter Clone: Finding My Footing with Next.js, TypeScript, and Tailwind",
  excerpt: "Early lessons from my Twitter clone: learning Next.js, TypeScript, Tailwind, and Zustand while building the layout and login/register modals.",
  image: blogimagetrailbridge,
  imageAlt: "Mountain trail bridge used as the cover for my Twitter clone learning notes",
  elevation: "1,100 ft",
  readTime: "8 MIN READ",
  comments: 0,
  featured: false,
  date: "October 30, 2026",
  slug: "starting-twitter-clone-nextjs-typescript-tailwind",
  content: [
    {
      "type": "paragraph",
      "text": "After finishing my search engine and YouTube clone projects, I started a new tutorial: building a Twitter clone."
    },
    {
      "type": "paragraph",
      "text": "I expected more practice with React. What I found was a project that also introduced Next.js, TypeScript, Tailwind CSS, and Zustand. Familiar ideas like components and props were still there, but they were surrounded by syntax I hadn't used before."
    },
    {
      "type": "paragraph",
      "text": "I've been able to follow along and build the early interface, but following the steps hasn't always meant understanding them. Sometimes I needed to pause over a single line before I could explain what it did."
    },
    {
      "type": "paragraph",
      "text": "This post is a checkpoint from that stage of the trail: setting up the project, building the layout, and creating the login and registration modals. The database and real authentication work are still ahead."
    },
    {
      "type": "heading",
      "text": "Sorting Out What Each Tool Does",
      "id": "sorting-out-what-each-tool-does"
    },
    {
      "type": "paragraph",
      "text": "One of my first challenges was figuring out which technology I was looking at."
    },
    {
      "type": "paragraph",
      "text": "Was an unfamiliar line part of Next.js? TypeScript? React? It helped to give each tool a specific job:"
    },
    {
      "type": "table",
      "caption": "The tools in this project",
      "headers": [
        "Tool",
        "Its role in this project"
      ],
      "rows": [
        [
          "React",
          "Builds components and updates the interface when state changes"
        ],
        [
          "Next.js",
          "Provides the application framework and page routing"
        ],
        [
          "TypeScript",
          "Checks the types of data and props during development"
        ],
        [
          "Tailwind CSS",
          "Styles the interface through utility classes"
        ],
        [
          "Zustand",
          "Shares state between components, including modal visibility"
        ]
      ]
    },
    {
      "type": "paragraph",
      "text": "Breaking this down made the files easier to read. An interface declaration belongs to TypeScript. A call to useState belongs to React. A class like lg:hidden belongs to Tailwind."
    },
    {
      "type": "paragraph",
      "text": "I don't have to understand every tool at once to identify what a particular line is responsible for."
    },
    {
      "type": "heading",
      "text": "Getting Past the First Setup Error",
      "id": "getting-past-the-first-setup-error"
    },
    {
      "type": "paragraph",
      "text": "My first obstacle appeared before I had built much of anything."
    },
    {
      "type": "paragraph",
      "text": "The tutorial instructed me to run:"
    },
    {
      "type": "code",
      "code": "npx tailwindcss init -p"
    },
    {
      "type": "paragraph",
      "text": "Instead of creating configuration files, npm reported that it couldn't determine which executable to run."
    },
    {
      "type": "paragraph",
      "text": "The tutorial used Tailwind's version 3 setup, while the newer version had a different installation process. Installing Tailwind v3 allowed me to continue with the tutorial's instructions."
    },
    {
      "type": "paragraph",
      "text": "That was an early reminder to check versions when following an older tutorial. A command can be correct for the tutorial's environment and still fail in a newly created project."
    },
    {
      "type": "heading",
      "text": "Learning Where Next.js Fits",
      "id": "learning-where-next-js-fits"
    },
    {
      "type": "paragraph",
      "text": "This project uses Next.js's Pages Router. I'm learning how files in the pages folder connect to routes, and how pages/_app.tsx provides a shared wrapper around the active page."
    },
    {
      "type": "paragraph",
      "text": "My app wrapper renders the login and registration modals, then places the page inside a shared layout:"
    },
    {
      "type": "code",
      "code": "<>\n  <RegisterModal />\n  <LoginModal />\n  <Layout>\n    <Component {...pageProps} />\n  </Layout>\n</>"
    },
    {
      "type": "paragraph",
      "text": "The layout supplies the sidebar and surrounding structure. The active page supplies its content through children."
    },
    {
      "type": "paragraph",
      "text": "Seeing those pieces together helped me understand why a layout component is useful: I can keep the shared structure in one place while changing the page content inside it."
    },
    {
      "type": "heading",
      "text": "Understanding TypeScript Interfaces",
      "id": "understanding-typescript-interfaces"
    },
    {
      "type": "paragraph",
      "text": "TypeScript has been one of the bigger adjustments for me."
    },
    {
      "type": "paragraph",
      "text": "When the presenter said we were creating an “interface,” I initially needed to clarify what that meant. In this context, it meant describing the props a component accepts."
    },
    {
      "type": "paragraph",
      "text": "For example:"
    },
    {
      "type": "code",
      "code": "interface ModalProps {\n  isOpen?: boolean;\n  onClose: () => void;\n  title?: string;\n  actionLabel: string;\n}"
    },
    {
      "type": "paragraph",
      "text": "I'm learning to read this as a description:"
    },
    {
      "type": "list",
      "items": [
        "isOpen is an optional true-or-false value.",
        "onClose is a required function that takes no arguments and whose return value isn't used.",
        "title is optional text.",
        "actionLabel is required text."
      ]
    },
    {
      "type": "paragraph",
      "text": "The interface doesn't create the modal or make it close. It helps TypeScript check the values passed into it. The component still needs to use those props to produce its appearance and behavior."
    },
    {
      "type": "paragraph",
      "text": "That distinction has become useful throughout the project."
    },
    {
      "type": "heading",
      "text": "Translating Tailwind Back into CSS",
      "id": "translating-tailwind-back-into-css"
    },
    {
      "type": "paragraph",
      "text": "Tailwind also felt unfamiliar at first. I was used to writing CSS rules, so a long list of classes took some effort to read."
    },
    {
      "type": "paragraph",
      "text": "One sidebar element uses:"
    },
    {
      "type": "code",
      "code": "className=\"col-span-1 h-full pr-4 md:pr-6\""
    },
    {
      "type": "paragraph",
      "text": "With the default Tailwind v3 settings, that means the element spans one grid column, uses the parent's full height, and has right padding of 1rem. At widths of 768px and above, that padding becomes 1.5rem."
    },
    {
      "type": "paragraph",
      "text": "Translating the classes into CSS concepts I already know has helped more than trying to memorize them all at once."
    },
    {
      "type": "paragraph",
      "text": "The responsive Tweet button gave me a practical example. The smaller-screen feather button uses lg:hidden, while the larger text button uses hidden lg:block."
    },
    {
      "type": "paragraph",
      "text": "I accidentally wrote lg: block with a space. That prevented the responsive class from working, leaving the text button hidden. Fixing the space made the button appear at larger widths."
    },
    {
      "type": "paragraph",
      "text": "It was a small typo, but understanding the class made the fix meaningful."
    },
    {
      "type": "heading",
      "text": "Building Reusable Pieces",
      "id": "building-reusable-pieces"
    },
    {
      "type": "paragraph",
      "text": "The login and registration forms share a modal component, along with reusable Input and Button components."
    },
    {
      "type": "paragraph",
      "text": "The shared modal handles the surrounding structure. Each form supplies its own title, fields, footer, and action label. This gives me another example of React composition: combining smaller pieces to create different interfaces."
    },
    {
      "type": "paragraph",
      "text": "My missing placeholder text taught me something about that process."
    },
    {
      "type": "paragraph",
      "text": "I passed placeholder=\"Email\" to my Input component and included placeholder in its props interface. But I hadn't connected it to the actual HTML input:"
    },
    {
      "type": "code",
      "code": "<input placeholder={placeholder} />"
    },
    {
      "type": "paragraph",
      "text": "The value had reached my component, but stopped there."
    },
    {
      "type": "paragraph",
      "text": "Now, when something is missing, I have another question to ask: did I pass the prop all the way to the element that needs it?"
    },
    {
      "type": "heading",
      "text": "Connecting Inputs to State",
      "id": "connecting-inputs-to-state"
    },
    {
      "type": "paragraph",
      "text": "The forms also give me more practice with controlled inputs:"
    },
    {
      "type": "code",
      "code": "const [email, setEmail] = useState('');\n\n<Input\n  placeholder=\"Email\"\n  value={email}\n  onChange={(e) => setEmail(e.target.value)}\n/>"
    },
    {
      "type": "paragraph",
      "text": "The state value supplies the text displayed in the field. When I type, the change handler updates that state, and React renders the updated value."
    },
    {
      "type": "paragraph",
      "text": "Tracing those steps makes it easier to understand how typing becomes data the application can use later."
    },
    {
      "type": "heading",
      "text": "Opening Modals with Shared State",
      "id": "opening-modals-with-shared-state"
    },
    {
      "type": "paragraph",
      "text": "The Tweet button and login modal live in different components. Zustand gives them access to the same modal state."
    },
    {
      "type": "paragraph",
      "text": "The store includes an isOpen value and actions to change it. The button calls the opening action, and the modal uses the visibility value to decide whether to display its content."
    },
    {
      "type": "paragraph",
      "text": "I ran into an error here too. I referenced useLoginModal without calling it. Adding the parentheses gave me the store values and actions:"
    },
    {
      "type": "code",
      "code": "const loginModal = useLoginModal();"
    },
    {
      "type": "paragraph",
      "text": "Then, inside the click handler:"
    },
    {
      "type": "code",
      "code": "loginModal.onOpen();"
    },
    {
      "type": "paragraph",
      "text": "This helped connect several ideas: a click triggers a function, the function changes state, and that state change updates the interface."
    },
    {
      "type": "heading",
      "text": "Learning to Read the Callback Code",
      "id": "learning-to-read-the-callback-code"
    },
    {
      "type": "paragraph",
      "text": "I'm also getting used to handlers wrapped in useCallback:"
    },
    {
      "type": "code",
      "code": "const handleClose = useCallback(() => {\n  if (disabled) return;\n  onClose();\n}, [disabled, onClose]);"
    },
    {
      "type": "paragraph",
      "text": "The early return stops the handler when the modal is disabled. Otherwise, it calls the supplied closing function."
    },
    {
      "type": "paragraph",
      "text": "useCallback caches the function reference between renders when its dependencies are unchanged. It doesn't call the function itself. Understanding the handler's job first makes the extra hook syntax easier to approach."
    },
    {
      "type": "heading",
      "text": "My Next Checkpoint",
      "id": "my-next-checkpoint"
    },
    {
      "type": "paragraph",
      "text": "At this stage, the forms provide the interface for login and registration. They aren't connected to real account authentication yet."
    },
    {
      "type": "paragraph",
      "text": "Before moving into that work, I'm taking time to review how props travel through components, how local state controls inputs, and how shared state connects the sidebar to the modals."
    },
    {
      "type": "paragraph",
      "text": "I still don't find every part of this stack comfortable. But I can now explain several lines that initially felt like something I was copying without understanding."
    },
    {
      "type": "paragraph",
      "text": "For this stretch of the trail, that's the progress I want to keep building on: following the tutorial, pausing when something is unclear, and gradually making the code easier to explain in my own words."
    },
    {
      "type": "paragraph",
      "text": "Tutorial credit: This project follows Code With Antonio's Twitter clone tutorial (https://www.youtube.com/watch?v=ytkG7RT6SvU). This post documents my learning during the early layout and modal-building stage."
    },
    {
      "type": "paragraph",
      "text": "Project repository: my-twitter-clone on GitHub (https://github.com/cassiebezick/my-twitter-clone)"
    }
  ]
},


{
  id: 14,
  mileMarker: 13,
  category: "REACT",
  title: "Twitter Clone Foundations: A Beginner’s Guide to the Moving Parts",
  excerpt: "A beginner-friendly review of the setup, components, TypeScript props, Tailwind classes, form state, callbacks, and shared modals behind my Twitter clone.",
  image: blogimagemountainscode,
  imageAlt: "A timber trail bridge crossing an Alaskan gorge",
  elevation: "1,150 ft",
  readTime: "9 MIN READ",
  comments: 0,
  featured: false,
  date: "November 13, 2026",
  slug: "twitter-clone-foundations-beginner-guide",
  content: [
    {
      "type": "paragraph",
      "text": "Before my Twitter clone had working accounts, posts, or likes, I had to understand the pieces that made up its interface. I was learning Next.js, TypeScript, Tailwind CSS, and Zustand alongside familiar React concepts. Sometimes one line of code was enough to make me pause the tutorial."
    },
    {
      "type": "paragraph",
      "text": "I put together a beginner study guide to help me review those foundations. This post turns those notes into a trail reference: what each tool does, how components fit together, and how typing into a form becomes React state."
    },
    {
      "type": "callout",
      "title": "THIS CHECKPOINT",
      "text": "These notes focus on setup, layout, and the login and registration interface from roughly the first hour of the tutorial. Database configuration and real authentication come later. The examples are simplified explanations, not a complete application."
    },
    {
      "type": "heading",
      "id": "tools-and-their-jobs",
      "text": "Giving Each Tool a Job"
    },
    {
      "type": "table",
      "caption": "The tools behind the early interface",
      "headers": [
        "Tool",
        "What I used it for"
      ],
      "rows": [
        [
          "JavaScript",
          "Functions, events, conditions, and changes to data."
        ],
        [
          "React",
          "Reusable components and interfaces that respond to state."
        ],
        [
          "TypeScript",
          "Describing the values that props and functions expect."
        ],
        [
          "Next.js",
          "Organizing pages and providing the application framework."
        ],
        [
          "Tailwind CSS",
          "Styling with utility classes."
        ],
        [
          "Zustand",
          "Sharing modal visibility between components."
        ],
        [
          "React Icons",
          "Displaying icons as components."
        ],
        [
          "Node.js and npm",
          "Running development tools, installing packages, and starting the development server."
        ],
        [
          "PostCSS",
          "Processing CSS during the build."
        ]
      ]
    },
    {
      "type": "paragraph",
      "text": "It helped to identify the tool before trying to understand the line. An interface declaration is TypeScript. useState is React. A class such as lg:hidden is Tailwind. They work together, but each has a different responsibility."
    },
    {
      "type": "heading",
      "id": "setup-and-folders",
      "text": "Understanding Setup and Project Structure"
    },
    {
      "type": "paragraph",
      "text": "npm install installs the dependencies listed in package.json. npm install package-name adds a package, while npm run dev starts the development server defined by the project. npx runs a package command."
    },
    {
      "type": "paragraph",
      "text": "My Tailwind setup followed the version 3 approach used in the tutorial. That distinction mattered when an installation command did not behave as expected. Setup instructions need to match the version being used."
    },
    {
      "type": "code",
      "code": "npm install -D tailwindcss@3 postcss autoprefixer\nnpx tailwindcss init -p"
    },
    {
      "type": "table",
      "caption": "Finding my way around a Pages Router project",
      "headers": [
        "Location",
        "Purpose"
      ],
      "rows": [
        [
          "pages/index.tsx",
          "The home page."
        ],
        [
          "pages/_app.tsx",
          "A shared wrapper around the active page."
        ],
        [
          "components/",
          "Reusable interface pieces."
        ],
        [
          "hooks/",
          "Reusable hooks and shared-store hooks."
        ],
        [
          "styles/globals.css",
          "Global styles and Tailwind directives."
        ],
        [
          "public/",
          "Static files available through URLs."
        ],
        [
          "package.json",
          "Dependencies and project scripts."
        ],
        [
          "tsconfig.json",
          "TypeScript settings and configured path aliases."
        ]
      ]
    },
    {
      "type": "paragraph",
      "text": "This project uses the Pages Router. Examples using app/layout.tsx belong to a different Next.js routing approach. Knowing which setup I was following helped me avoid mixing instructions."
    },
    {
      "type": "heading",
      "id": "components-props-and-children",
      "text": "Components, Props, and Children"
    },
    {
      "type": "paragraph",
      "text": "A component is a function that returns part of the interface. Props supply information to that component. The children prop represents content placed between its opening and closing tags."
    },
    {
      "type": "code",
      "code": "<Layout>\n  <Header label=\"Home\" />\n  <p>Your feed goes here.</p>\n</Layout>"
    },
    {
      "type": "paragraph",
      "text": "Layout supplies the shared structure and renders children where the page content belongs. This makes it possible to reuse the same surrounding layout across different pages."
    },
    {
      "type": "paragraph",
      "text": "JSX resembles HTML, but braces let it include JavaScript expressions. Component names start with capital letters, className supplies CSS classes, and fragments group elements without adding an extra wrapper."
    },
    {
      "type": "heading",
      "id": "typescript-props",
      "text": "Reading TypeScript Props"
    },
    {
      "type": "code",
      "code": "interface ModalProps {\n  isOpen?: boolean;\n  onClose: () => void;\n  title?: string;\n  actionLabel: string;\n}"
    },
    {
      "type": "list",
      "items": [
        "isOpen?: boolean means the visibility prop is optional and accepts true or false when supplied.",
        "onClose: () => void describes a required function with no arguments whose return value is not used.",
        "title?: string allows optional text.",
        "actionLabel: string requires text for the action button."
      ]
    },
    {
      "type": "paragraph",
      "text": "The interface describes expected values. It does not create the modal or make it close. The component still needs code that uses those props. The question mark also does not set a default value; an omitted prop is normally undefined."
    },
    {
      "type": "heading",
      "id": "tailwind-and-responsive-layouts",
      "text": "Translating Tailwind into Familiar CSS"
    },
    {
      "type": "table",
      "caption": "Examples using default Tailwind v3 settings",
      "headers": [
        "Class",
        "Meaning"
      ],
      "rows": [
        [
          "grid grid-cols-4",
          "Create a grid with four equal-width columns."
        ],
        [
          "col-span-1",
          "Occupy one grid column."
        ],
        [
          "flex flex-col",
          "Arrange flex children vertically."
        ],
        [
          "items-center",
          "Center items along the flex cross axis."
        ],
        [
          "gap-4",
          "Add 1rem of space between items."
        ],
        [
          "px-4 py-2",
          "Use 1rem horizontal and 0.5rem vertical padding."
        ],
        [
          "hidden lg:block",
          "Hide by default; display as a block at 1024px and wider."
        ],
        [
          "hover:opacity-70",
          "Change opacity while the element is hovered."
        ]
      ]
    },
    {
      "type": "paragraph",
      "text": "The prefixes describe when a style applies. Responsive prefixes depend on viewport width. Hover, focus, and disabled prefixes depend on an element’s state. Writing lg: block with a space breaks the intended class, which explained one of my early missing-button problems."
    },
    {
      "type": "paragraph",
      "text": "A modal combines these CSS ideas: a fixed overlay covers the viewport, flex utilities center its contents, and a stacking level places it above other content. The visual styling is one piece; keyboard behavior and focus management need attention too."
    },
    {
      "type": "heading",
      "id": "reusing-components",
      "text": "Reusing Components and Passing Props Through"
    },
    {
      "type": "paragraph",
      "text": "The login and registration forms share a Modal, Input, and Button. Each form supplies different content while the shared components handle their common structure."
    },
    {
      "type": "paragraph",
      "text": "One lesson came from missing placeholder text. Adding placeholder to the interface and passing it into my custom Input was not enough. The component also had to pass it to the actual HTML input."
    },
    {
      "type": "code",
      "code": "function Input({ placeholder, value, onChange }) {\n  return (\n    <input\n      placeholder={placeholder}\n      value={value}\n      onChange={onChange}\n    />\n  );\n}"
    },
    {
      "type": "paragraph",
      "text": "This simplified example leaves out the TypeScript props declaration to make the data path easier to see. Receiving a prop and applying it are separate steps. The same applies to disabled and type=\"password\"."
    },
    {
      "type": "heading",
      "id": "state-and-controlled-inputs",
      "text": "Connecting Inputs to State"
    },
    {
      "type": "code",
      "code": "const [email, setEmail] = useState('');\n\n<Input\n  placeholder=\"Email\"\n  value={email}\n  onChange={(e) => setEmail(e.target.value)}\n/>"
    },
    {
      "type": "paragraph",
      "text": "email holds the current text. value displays that text in the input. Typing calls onChange, which uses setEmail to update state. React then renders the new value. This is a controlled input."
    },
    {
      "type": "paragraph",
      "text": "A placeholder is a hint for an empty field. It is not the field’s value or a replacement for an accessible label."
    },
    {
      "type": "heading",
      "id": "events-and-callbacks",
      "text": "Understanding Events and Callbacks"
    },
    {
      "type": "code",
      "code": "<button onClick={handleClose}>Close</button>"
    },
    {
      "type": "paragraph",
      "text": "Passing handleClose gives React a function to call later. Writing handleClose() there would call it during rendering. A callback is simply a function passed to another piece of code to call."
    },
    {
      "type": "code",
      "code": "const handleClose = useCallback(() => {\n  if (disabled) return;\n  onClose();\n}, [disabled, onClose]);"
    },
    {
      "type": "paragraph",
      "text": "I read the function’s job first: stop if disabled; otherwise call onClose. useCallback caches the function reference when its dependencies stay the same. It does not call the function or make it run only once. The dependency array needs to match the values the callback reads from its surrounding scope."
    },
    {
      "type": "heading",
      "id": "shared-modal-state",
      "text": "Connecting Separate Components with Zustand"
    },
    {
      "type": "paragraph",
      "text": "The sidebar button and login modal live in different components. A Zustand store lets them share an isOpen value and actions that update it."
    },
    {
      "type": "code",
      "code": "const loginModal = useLoginModal();\n\n// Inside a click handler:\nloginModal.onOpen();"
    },
    {
      "type": "paragraph",
      "text": "The parentheses on useLoginModal() matter: they call the hook and give the component access to the store. Calling onOpen changes shared state. The modal reads that state and decides whether to display itself."
    },
    {
      "type": "paragraph",
      "text": "Closing one modal and opening another switches between login and registration. Opening a modal changes interface state; router.push changes the page route. These are different actions."
    },
    {
      "type": "heading",
      "id": "loading-and-conditional-rendering",
      "text": "Loading States and Conditional Rendering"
    },
    {
      "type": "code",
      "code": "if (!isOpen) {\n  return null;\n}"
    },
    {
      "type": "paragraph",
      "text": "Returning null tells React to render no visible content for the component. Hooks still need to be called consistently before conditional early returns."
    },
    {
      "type": "paragraph",
      "text": "Loading state can disable inputs and buttons while a request runs. try wraps the attempted operation, catch handles errors, and finally resets loading afterward. At this early tutorial stage, the forms were still interface scaffolding. Displaying a login form did not mean real authentication was connected yet."
    },
    {
      "type": "heading",
      "id": "tracing-the-flow",
      "text": "Tracing the Whole Interaction"
    },
    {
      "type": "list",
      "items": [
        "Clicking Tweet calls the login store’s opening action.",
        "The shared isOpen value changes.",
        "The subscribed modal component renders the form.",
        "Typing updates local form state.",
        "Clicking the action button calls the supplied submission handler.",
        "When a real request is added later, loading state can disable controls until it finishes."
      ]
    },
    {
      "type": "paragraph",
      "text": "Tracing that interaction connected several concepts that had felt separate: events, props, local state, shared state, and rendering."
    },
    {
      "type": "heading",
      "id": "practice-checkpoints",
      "text": "Small Checkpoints for Reviewing"
    },
    {
      "type": "list",
      "items": [
        "Change a button’s actionLabel and trace which component supplies it and which displays it.",
        "Translate five Tailwind classes into familiar CSS concepts.",
        "Follow one input value from state through onChange and back to the next render.",
        "Trace a sidebar click through the store to modal visibility.",
        "Check which values a useCallback reads and compare them with its dependencies.",
        "Ask whether a feature is only visible in the interface or also connected to server-side behavior."
      ]
    },
    {
      "type": "paragraph",
      "text": "I do not need to memorize every line before moving forward. Being able to describe the job of a line, find where its values come from, and follow what happens next gives me a stronger starting point."
    },
    {
      "type": "paragraph",
      "text": "In the next post, Building a Twitter Clone: Connecting the Frontend to the Backend, I look at the completed application and the work that followed: accounts, database connections, images, posts, likes, replies, and notifications."
    },
    {
      "type": "paragraph",
      "text": "Tutorial credit: Code With Antonio’s Twitter clone tutorial — https://www.youtube.com/watch?v=ytkG7RT6SvU. These notes are a concept-based review of the early setup and interface work, not a complete transcript or an exact lesson-by-lesson inventory."
    }
  ]  
},


{
  id: 15,
  mileMarker: 14,
  category: "PROJECTS",
  title: "Building a Twitter Clone: Connecting the Frontend to the Backend",
  excerpt: "Completing my Twitter clone introduced me to authentication, databases, image uploads, and the connections behind posts, likes, replies, and notifications.",
  image: bloglandscape2,
  imageAlt: "A timber trail bridge crossing an Alaskan gorge",
  elevation: "1,200 ft",
  readTime: "7 MIN READ",
  comments: 0,
  featured: false,
  date: "November 13, 2026",
  slug: "building-twitter-clone-frontend-backend",
  content: [
    {
      type: "paragraph",
      text: "Finishing my Twitter clone marked a new milestone in my coding journey. My previous projects helped me practice React components, styling, and requesting information from APIs. This project introduced me to building the server routes and database connections behind an application, too.",
    },
    {
      type: "paragraph",
      text: "I followed Code With Antonio’s Twitter clone tutorial to build the project, working through each feature and troubleshooting differences between the tutorial and my setup. Along the way, I connected user accounts, editable profiles, image uploads, posts, likes, replies, and notifications.",
    },
    {
      type: "paragraph",
      text: <><a href="https://my-twitter-clone.vercel.app/" target="_blank" rel="noopener noreferrer">View the live project</a>{" · "}<a href="https://github.com/cassiebezick/my-twitter-clone" target="_blank" rel="noopener noreferrer">Explore the GitHub repository</a></>,
    },
    {
      type: "heading",
      id: "mapping-out-the-application",
      text: "Mapping Out the Application",
    },
    {
      type: "paragraph",
      text: "This project had more connected pieces than anything I had built before. Breaking it into smaller sections helped me understand each part’s purpose.",
    },
    {
      type: "table",
      caption: "The parts of my Twitter clone",
      headers: ["Part", "What I built and practiced"],
      rows: [
        ["Layout and navigation", "A shared page layout with a sidebar, navigation links, and a suggested-users area."],
        ["Reusable components", "Buttons, inputs, avatars, headers, and modals used throughout the application."],
        ["User accounts", "Registration, login, logout, and checking which user is signed in."],
        ["User profiles", "Profile pages with names, usernames, bios, images, and follower information."],
        ["Profile editing", "A modal for updating profile details, a profile photo, and a cover image."],
        ["Following", "Following and unfollowing other users."],
        ["Posts", "Creating posts and displaying them in feeds and on individual post pages."],
        ["Likes", "Toggling a heart icon and displaying the number of likes."],
        ["Comments", "Adding replies and displaying them beneath a post."],
        ["Notifications", "Displaying notifications about activity in the application."],
        ["Deployment", "Publishing the completed project with Vercel."],
      ],
    },
    {
      type: "heading",
      id: "building-reusable-components",
      text: "Building the Interface with Reusable Components",
    },
    {
      type: "paragraph",
      text: "One of the first lessons was how much a larger application benefits from reusable components. Instead of creating a different modal for every interaction, the project uses a shared modal component. Login, registration, and profile editing supply their own content and actions.",
    },
    {
      type: "paragraph",
      text: "Buttons and inputs follow the same idea. Props let each component adapt to its situation while keeping its basic appearance and behavior consistent.",
    },
    {
      type: "paragraph",
      text: "TypeScript interfaces helped describe those props. A line such as onClose: () => void started to make more sense when I could connect it to a specific action: the parent supplies a function, and the modal calls it when it needs to close.",
    },
    {
      type: "heading",
      id: "accounts-and-authentication",
      text: "Understanding Accounts and Authentication",
    },
    {
      type: "paragraph",
      text: "Authentication was one of the biggest new concepts for me. The registration process stores a user in the database with a hashed password. During login, the application checks the supplied credentials. A session then allows the application to recognize the signed-in user across requests.",
    },
    {
      type: "paragraph",
      text: "I also learned why the server needs to check authentication before allowing changes. Showing an edit button in the interface is only one part of the feature. The server must verify who is making the request before updating a profile or creating a post.",
    },
    {
      type: "heading",
      id: "connecting-to-the-database",
      text: "Connecting the Interface to the Database",
    },
    {
      type: "paragraph",
      text: "The application helped me understand how frontend and backend code work together. When someone creates a post, the process looks like this:",
    },
    {
      type: "list",
      items: [
        "1. The form stores their text in React state.",
        "2. Axios sends that text to an API route.",
        "3. The server checks the signed-in user.",
        "4. Prisma creates the post in MongoDB.",
        "5. The interface requests updated data and displays the new post.",
      ],
    },
    {
      type: "paragraph",
      text: "Following this process made API routes feel more concrete. They are the server-side places where my application receives requests, checks information, and performs database operations.",
    },
    {
      type: "paragraph",
      text: "Prisma also helped me work with relationships: a post belongs to a user, comments connect to posts, and likes keep track of the users who liked a post.",
    },
    {
      type: "heading",
      id: "images-and-base64",
      text: "Learning About Images and Base64",
    },
    {
      type: "paragraph",
      text: "Profile images introduced another unfamiliar concept: Base64. For this tutorial, selected images are converted into text strings that can be previewed in the browser and sent with the profile information. React Dropzone handles selecting or dragging an image into the upload area.",
    },
    {
      type: "paragraph",
      text: "This feature also taught me that image size affects requests. My upload initially failed with a 413 error because the request exceeded the API route’s body-size limit. Adjusting that limit allowed the image to save.",
    },
    {
      type: "heading",
      id: "keeping-the-screen-updated",
      text: "Keeping the Screen Updated",
    },
    {
      type: "paragraph",
      text: "Saving information to the database does not automatically update everything already displayed in the browser. SWR helped manage fetching and refreshing data. After an action such as creating a post or liking one, calling mutate() tells SWR to refresh the relevant information.",
    },
    {
      type: "paragraph",
      text: "I began to see the difference between local form state—such as the text someone is typing—and saved data retrieved from the server.",
    },
    {
      type: "heading",
      id: "debugging-lessons",
      text: "Debugging Lessons Along the Trail",
    },
    {
      type: "paragraph",
      text: "Some of my most useful learning happened when something did not work.",
    },
    {
      type: "list",
      items: [
        "A misplaced brace changed the program’s behavior. My profile update was inside the wrong conditional block, so valid information skipped the database update.",
        "Empty inputs still need consistent values. Using ?? '' prevented missing profile information from becoming null or undefined input values.",
        "Authentication errors needed server-side investigation. A generic browser message led me to the terminal, where I found the session problem and updated the authentication helper.",
        "One missing slash changed an API address. Writing api/like instead of /api/like sent the request to the wrong location.",
        "The right data matters as much as the right styling. My heart icon updated, but its count displayed comments because I had referenced the wrong array.",
      ],
    },
    {
      type: "paragraph",
      text: "These issues encouraged me to read error messages more carefully and trace a feature through its components, hooks, API route, and database operation.",
    },
    {
      type: "heading",
      id: "technologies-used-and-practiced",
      text: "Technologies I Used and Practiced",
    },
    {
      type: "table",
      caption: "The technologies behind the project",
      headers: ["Technology", "Its role in the project"],
      rows: [
        ["React", "Building components and managing interface state."],
        ["Next.js Pages Router", "Organizing pages, dynamic routes, and server-side API routes."],
        ["TypeScript", "Describing props, function parameters, and expected values."],
        ["Tailwind CSS", "Styling layouts, responsive behavior, and interactive states."],
        ["MongoDB", "Storing users, posts, comments, and notifications."],
        ["Prisma", "Defining data models and reading or changing database records."],
        ["NextAuth.js", "Managing authentication and sessions."],
        ["bcrypt", "Hashing passwords and comparing login passwords with stored hashes."],
        ["Axios", "Sending requests from the interface to API routes."],
        ["SWR", "Fetching, caching, and refreshing server data."],
        ["Zustand", "Sharing modal state across components."],
        ["React Dropzone", "Handling image selection and drag-and-drop input."],
        ["React Hot Toast", "Showing success and error messages."],
        ["date-fns", "Formatting dates and displaying how long ago posts were created."],
        ["React Icons and React Spinners", "Adding icons and loading indicators."],
        ["Git, GitHub, and Vercel", "Tracking changes, storing the code, and deploying the application."],
      ],
    },
    {
      type: "heading",
      id: "what-im-taking-forward",
      text: "What I’m Taking Forward",
    },
    {
      type: "paragraph",
      text: "I finished this project with a better understanding of how a full-stack application fits together. I am still learning the individual tools, but I can now follow more of the path from a user clicking a button to information being saved and displayed.",
    },
    {
      type: "paragraph",
      text: "Following the tutorial gave me a structure to work within. Debugging my own version gave me opportunities to slow down, ask questions, and understand why the code behaved the way it did.",
    },
    {
      type: "paragraph",
      text: "This was another stretch of the trail where the concepts became clearer through building—and through fixing what broke.",
    },
    {
      type: "paragraph",
      text: <>Tutorial credit: This project follows <a href="https://www.youtube.com/watch?v=ytkG7RT6SvU" target="_blank" rel="noopener noreferrer">Code With Antonio’s Twitter clone tutorial</a>. This post documents my experience completing the project and working through the concepts.</>,
    }, 
    ], 
    },



  {
  id: 16,
  mileMarker: 15,
  category: "PROJECTS",
  title: "Building Scene Scout, My React Movie Search App",
  excerpt:
    "How I built a React movie search app with OMDb, connected search results to individual movie pages, and fixed a blank screen caused by a loading state.",
  image: mountainmovie,
  imageAlt: "A laptop and notebook with a mountain backdrop",
  elevation: "1,250 ft",
  readTime: "4 MIN READ",
  comments: 0,
  featured: false,
  date: "November 20, 2026",
  slug: "building-scene-scout",
  content: [
    {
      type: "paragraph",
      text: (
        <>
          When I started Scene Scout, I already knew what I wanted it to look
          like. I had a dark movie grid, an orange accent color, and a
          black-and-white mountain backdrop. I’d even made a fictional movie
          called <em>Northbound</em> so I could design the cards and detail page
          before connecting the API.
        </>
      ),
    },
    {
      type: "paragraph",
      text: (
        <>
          The turning point was replacing that sample card with real search
          results. Once I could search for <em>The Avengers</em>, click the 2012
          film, and see its actual cast and synopsis, I could finally trace how
          the pieces of the app worked together.
        </>
      ),
    },
    {
      type: "heading",
      id: "from-javascript-to-react",
      text: "From a JavaScript Project to a React App",
    },
    {
      type: "paragraph",
      text: "Scene Scout was my Frontend Simplified React final project. The assignment was to rebuild a movie search site in React and add a dedicated page for each movie.",
    },
    {
      type: "paragraph",
      text: "Breaking the site into components helped me see where each part of the work belonged. The header handles the search form. The homepage reads the search and loads the results. The grid controls their order, and each card displays one movie. The detail page takes over when a visitor selects a film.",
    },
    {
      type: "paragraph",
      text: (
        <>
          I could build the layout with sample data first, then connect real
          data piece by piece. The <em>Northbound</em> mockup gave me something
          to compare against as I started working with posters, titles, and
          descriptions coming back from OMDb.
        </>
      ),
    },
    {
      type: "heading",
      id: "letting-the-url-remember-the-search",
      text: "Letting the URL Remember the Search",
    },
    {
      type: "paragraph",
      text: (
        <>
          I used two pieces of information in the URL. The first is the{" "}
          <strong>search query</strong>. When someone submits{" "}
          <code>avengers</code>, the homepage URL becomes{" "}
          <code>/?q=avengers</code>. React reads that query and loads the
          matching movies. Opening the same URL again runs the same search.
        </>
      ),
    },
    {
      type: "paragraph",
      text: (
        <>
          The second is the <strong>IMDb ID</strong>. When someone opens a card,
          the ID goes into a path such as <code>/movies/tt0848228</code>. The
          detail page reads that ID and requests the full movie record. This
          came in handy when searching <code>avengers</code> returned two films
          called <em>The Avengers</em>. Their titles matched, but their IDs
          pointed to different movies.
        </>
      ),
    },
    {
      type: "paragraph",
      text: (
        <>
          I carried the search query into the detail URL too. That lets{" "}
          <strong>Back to movies</strong> rebuild the previous search even after
          someone refreshes the detail page.
        </>
      ),
    },
    {
      type: "heading",
      id: "making-two-requests-to-omdb",
      text: "Making Two Requests to OMDb",
    },
    {
      type: "paragraph",
      text: (
        <>
          I used one OMDb request to <strong>search by title</strong> and
          another to <strong>look up a movie by ID</strong>. The search gives
          me what I need for the cards, including the title, year, poster, and
          IMDb ID. The ID lookup gives the detail page its synopsis, runtime,
          cast, and rating.
        </>
      ),
    },
    {
      type: "paragraph",
      text: (
        <>
          Both requests go through a Vercel function, which reads the API key
          on the server. Testing that function directly helped me understand
          what each error was telling me. When I saw{" "}
          <code>Invalid API key!</code>, I knew the request had made it all the
          way to OMDb. I activated the key from the email, tried the same
          request again, and finally saw the movie results come back.
        </>
      ),
    },
    {
      type: "paragraph",
      text: (
        <>
          I also learned that OMDb’s title search needs a search term. For the
          homepage, I chose <code>mountains</code> as a starter search. It fits
          the design and gives visitors real movies to browse as soon as the
          app loads.
        </>
      ),
    },
    {
      type: "heading",
      id: "what-a-blank-page-taught-me",
      text: "What a Blank Page Taught Me About Loading States",
    },
    {
      type: "paragraph",
      text: (
        <>
          At one point, the deployed site showed a blank page even though the
          API was returning movies. The crash happened on the{" "}
          <strong>first render</strong>, while the app was still waiting for
          those results.
        </>
      ),
    },
    {
      type: "paragraph",
      text: (
        <>
          I had written code to build six skeleton cards during loading, but
          the JSX still tried to call <code>movies.map()</code> before{" "}
          <code>movies</code> existed. I fixed it by having the grid render the{" "}
          <code>cards</code> variable I’d already prepared. That variable holds
          skeletons while the request is pending and real cards once the
          results arrive.
        </>
      ),
    },
    {
      type: "paragraph",
      text: "The same fix helped me connect sorting to what was actually on screen. I sorted a copy of the results and rendered the cards from that copy. Now changing the dropdown reorders the movies already in the grid without making another API request.",
    },
    {
      type: "heading",
      id: "what-im-taking-into-my-next-project",
      text: "What I’m Taking Into My Next Project",
    },
    {
      type: "paragraph",
      text: "Before Scene Scout, I understood components, state, routing, and API requests best as separate exercises. This project gave me a way to see them in the same interaction. A search changes the URL. The URL determines what to fetch. The response gives React something to render.",
    },
    {
      type: "paragraph",
      text: "That’s also the order I’d use to debug it again. If I search for a movie and the grid stays blank, I know to check the URL first, then the API response, then what the component renders while it waits.",
    },
    {
      type: "paragraph",
      text: (
        <>
          <a
            href="https://final-react-project-fes.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Explore Scene Scout
          </a>
          {" · "}
          <a
            href="https://github.com/cassiebezick/final-react-project-fes"
            target="_blank"
            rel="noopener noreferrer"
          >
            View the code on GitHub
          </a>
        </>
      ),
    },
  ],
},



  {
    id: 17,
    mileMarker: 16,
    category: "PROJECTS",
    title: "What I Learned About Making a Homepage Lighter",
    excerpt:
      "What a 1.79 MB hero image taught me about responsive images, WebP compression, lazy loading, and self-hosted fonts.",
    image: blogimageresponsive,
    elevation: "1,300 ft",
    readTime: "4 MIN READ",
    comments: 0,
    featured: false,
    date: "December 8, 2026",
    slug: "making-a-homepage-lighter",
    content: [
      {
        type: "paragraph",
        text: "I expected the Calico Media homepage to get lighter after I updated its responsive images. Then I checked Chrome DevTools and saw the reported page weight go from 2.6 MB to 2.8 MB. That sent me back to the Network tab to see which files the browser was actually downloading.",
      },
      {
        type: "paragraph",
        text: "Working through that question taught me how responsive images, compression, lazy loading, and self-hosted fonts each affect what visitors download.",
      },
      {
        type: "heading",
        id: "resize-images",
        text: "Resize images for the space they occupy",
      },
      {
        type: "paragraph",
        text: "The original hero image was 3600 pixels wide and about 2.78 MB. I had already made two smaller versions, one 575 pixels wide and one 1000 pixels wide. Giving the browser both versions meant it could choose a file based on how the hero actually displays.",
      },
      {
        type: "paragraph",
        text: "It took me a while to understand how the three attributes work together.",
      },
      {
        type: "list",
        items: [
          "src points to the fallback image. I can use an optimized version here so the fallback is lightweight too.",
          "srcset lists the available files and their actual widths. A 575w label means the file itself is 575 pixels wide.",
          "sizes describes how wide the image is expected to appear at different viewport widths. The browser uses that estimate and the screen’s pixel density to choose a candidate.",
        ],
      },
      {
        type: "paragraph",
        text: "I had swapped the hero’s 575w and 1000w labels, so the browser was choosing based on incorrect information. I also learned that sizes needs to follow the CSS layout. A playbook card that takes up about a third of the grid on desktop needs a different estimate from a hero image that takes up much of the row.",
      },
      {
        type: "heading",
        id: "compress-images",
        text: "Compress the resized files",
      },
      {
        type: "paragraph",
        text: "My biggest surprise was that the 1000-pixel desktop hero was still 1.79 MB. I’d resized it and exported it as a PNG, and there was still room to save bytes with a separate compression pass.",
      },
      {
        type: "paragraph",
        text: "I learned how to use Squoosh to export the same image as WebP, keeping the dimensions and adjusting the quality setting. Starting around quality 80 gives me a place to compare the preview and the file size. I can zoom in on the details that matter and lower the quality a little if the image still looks good.",
      },
      {
        type: "paragraph",
        text: "Once I export both widths, I can swap the paths in src and srcset. If the widths stay the same, the 575w and 1000w labels stay the same too. Resizing changes how many pixels are in the image. Compression changes how many bytes it takes to store them.",
      },
      {
        type: "heading",
        id: "lazy-load-images",
        text: "Lazy-load images farther down the page",
      },
      {
        type: "paragraph",
        text: "I added loading=\"lazy\" to images in the feature rows, playbook cards, and workshop section. That lets the browser defer those requests until the images are near the viewport. The hero loads normally because it’s visible as soon as someone opens the page.",
      },
      {
        type: "paragraph",
        text: "A capture taken right after a reload can include fewer images than a capture taken after scrolling to the footer. I now keep scrolling consistent when I compare before and after measurements.",
      },
      {
        type: "heading",
        id: "self-host-woff2-fonts",
        text: "Use WOFF2 for self-hosted fonts",
      },
      {
        type: "paragraph",
        text: "I moved Inter into the project and loaded the regular and bold weights with @font-face. When I checked the files, the two TTFs added up to about 687 KB. That was a substantial part of the page for just two font weights.",
      },
      {
        type: "paragraph",
        text: "I learned that I can convert those same files to WOFF2, a compressed format for web fonts, and update the src in each @font-face rule. The regular weight still maps to 400 and the bold weight still maps to 700. In DevTools, the Font filter lets me verify which files loaded and compare their sizes.",
      },
      {
        type: "heading",
        id: "measure-network-requests",
        text: "Measure what the browser actually loads",
      },
      {
        type: "paragraph",
        text: "Now I open DevTools → Network, disable the cache, and reload at the viewport width I want to test. I keep the viewport and scrolling consistent between runs, sort the requests by size, and start with the largest file. When I’m testing a responsive image, I can inspect it and check currentSrc to see exactly which version the browser chose.",
      },
      {
        type: "paragraph",
        text: "I used to think that exporting a smaller image was enough to call it optimized. Seeing a 1.79 MB resized hero in the repo changed what I check. Now I look at the exported file’s size, confirm that the browser requests it where I expect, and compare the bytes transferred before and after the change.",
      },
    ]










    },
  {
    id: 18,
    mileMarker: 17,
    category: "PROJECTS",
    title: "What a Contact Form Taught Me About Spam Prevention",
    excerpt: "How a hidden honeypot field, a timing check, and server-side validation can help reduce automated contact form submissions.",
    image: cabinmailbox,
    imageAlt: "React search results on a desktop monitor in a cozy cabin overlooking Alaskan mountains.",
    elevation: "1,350 ft",
    readTime: "3 MIN READ",
    comments: 0,
    featured: false,
    date: "December 28, 2026",
    slug: "contact-form-spam-prevention",
    content: [
      {
        type: "paragraph",
        text: "I used to think about contact forms mostly from the front end: how the inputs looked, whether required fields worked, and what happened when someone clicked Submit. One of my Calico Media assignments pushed me to think about what happens after the form reaches the server."
      },
      {
        type: "paragraph",
        text: "The task was to add two simple, unobtrusive checks to an existing contact form. The goal was to reduce automated spam without adding another step for legitimate visitors."
      },
      {
        type: "heading",
        id: "a-field-that-people-never-need-to-fill-in",
        text: "A field that people never need to fill in"
      },
      {
        type: "paragraph",
        text: "The first technique was a honeypot. I added an ordinary text input named businessWebsite and hid it with CSS. The field was not part of the information the form actually needed."
      },
      {
        type: "paragraph",
        text: "Some automated bots fill in every input they find. If the honeypot contains a value when a submission arrives, the server can treat that as a sign of possible spam. A real visitor should not encounter the field during normal use."
      },
      {
        type: "paragraph",
        text: "I also learned to think about keyboard navigation when hiding an input. Setting tabindex to -1 removes a field from the normal tab order, but a complete implementation also needs to keep the hidden control out of the way of assistive technology and autofill."
      },
      {
        type: "heading",
        id: "measuring-how-long-the-form-takes",
        text: "Measuring how long the form takes"
      },
      {
        type: "paragraph",
        text: "The second check used Date.now(), which returns the current time in milliseconds. I recorded a timestamp when the form loaded, included it in the submitted data, and compared it with the current time on the server."
      },
      {
        type: "paragraph",
        text: "The assignment used a threshold of 3,000 milliseconds. If the form arrived in less than three seconds, or the timestamp was invalid, the server discarded it before the normal submission handler."
      },
      {
        type: "paragraph",
        text: "The timestamp is supplied by the browser, so it is not proof of a human visitor. A bot can forge it, and a fast legitimate submission could be flagged. I now understand why this is a heuristic rather than a security guarantee."
      },
      {
        type: "heading",
        id: "why-the-checks-belong-on-the-server",
        text: "Why the checks belong on the server"
      },
      {
        type: "paragraph",
        text: "Anything running in the browser can be bypassed. Keeping the actual decision on the Express server means the same rules apply even when a request is sent directly to the endpoint."
      },
      {
        type: "paragraph",
        text: "The checks also happen before the support notification or submission record is created. Returning the normal success response for a discarded submission avoids revealing which spam check was triggered."
      },
      {
        type: "heading",
        id: "what-i-m-taking-forward",
        text: "What I’m taking forward"
      },
      {
        type: "paragraph",
        text: "My biggest lesson was that a contact form is more than its interface. It has a client, a request, a server, and a decision about whether to accept the data."
      },
      {
        type: "paragraph",
        text: "In a future project, I would test a normal submission, a filled honeypot, a missing timestamp, and a submission that arrives too quickly. I would keep these checks separate from real input validation and consider rate limiting if abuse continued."
      }
    ]
  },
  {
    id: 19,
    mileMarker: 18,
    category: "PROJECTS",
    title: "Making React Dialogs More Accessible with Focus Management",
    excerpt: "What fixing a misplaced keyboard focus taught me about useRef, useEffect cleanup, and accessible React interfaces.",
    image: gatetrailmountains,
    imageAlt: "React project setup guide cover",
    elevation: "1,400 ft",
    readTime: "3 MIN READ",
    comments: 0,
    featured: false,
    date: "December 28, 2026",
    slug: "react-dialog-focus-management",
    content: [
      {
        type: "paragraph",
        text: "My first assignment in the Calico dashboard was a small accessibility bug in the Edit plan dialog. The dialog opened and closed, but focus did not reliably return to the button that originally opened it."
      },
      {
        type: "paragraph",
        text: "For someone navigating with a keyboard, that seemingly small detail can be disorienting. A dialog should not leave a visitor searching for their place in the page."
      },
      {
        type: "heading",
        id: "understanding-browser-focus",
        text: "Understanding browser focus"
      },
      {
        type: "paragraph",
        text: "Focus tells the browser which element is currently receiving keyboard interaction. Pressing Tab moves focus, and document.activeElement identifies the element that currently has it."
      },
      {
        type: "paragraph",
        text: "When an Edit plan button opens a dialog, I need to remember that button before moving focus into the dialog. If I capture the active element afterward, I might accidentally remember something inside the dialog instead."
      },
      {
        type: "heading",
        id: "remembering-a-dom-element-with-useref",
        text: "Remembering a DOM element with useRef"
      },
      {
        type: "paragraph",
        text: "React's useRef gives me a container whose .current value persists across renders. Unlike updating state, assigning to a ref does not request a render."
      },
      {
        type: "paragraph",
        text: "For this task, the value I wanted to remember was a DOM element rather than something displayed on the screen. Storing the previously focused element in a ref made sense."
      },
      {
        type: "paragraph",
        text: "Calling .focus() on that element later returns keyboard focus to it. Optional chaining, as in previousFocus.current?.focus(), avoids trying to call the method when no element was stored."
      },
      {
        type: "heading",
        id: "understanding-the-lifecycle-of-an-effect",
        text: "Understanding the lifecycle of an effect"
      },
      {
        type: "paragraph",
        text: "The other important concept was useEffect cleanup. An effect with isOpen as a dependency can respond to the dialog opening or closing. When it opens, the effect can remember the trigger and set the appropriate initial focus inside the dialog."
      },
      {
        type: "paragraph",
        text: "A cleanup function runs before the effect runs again with changed dependencies and when the component unmounts. That gives React a place to restore focus when the dialog closes, instead of duplicating the same operation in every close handler."
      },
      {
        type: "heading",
        id: "testing-more-than-the-close-button",
        text: "Testing more than the close button"
      },
      {
        type: "paragraph",
        text: "The assignment required the same focus behavior for five ways of closing the dialog: Escape, the × button, Cancel, clicking outside, and Save changes."
      },
      {
        type: "paragraph",
        text: "I learned to test the interaction with the keyboard in addition to the mouse. Saving changes might also be asynchronous, so focus should return when the dialog actually closes, not simply when the user starts saving."
      },
      {
        type: "heading",
        id: "what-i-m-taking-forward",
        text: "What I’m taking forward"
      },
      {
        type: "paragraph",
        text: "This exercise changed what I consider a finished component. Appearance is only one part of the experience. A well-designed dialog also needs sensible initial focus, keyboard behavior, and a predictable way back to the rest of the page."
      },
      {
        type: "paragraph",
        text: "Rather than replacing the existing dialog, I could fix a specific behavior inside the shared component. That is a lesson I can apply to other accessibility improvements in an existing codebase."
      }
    ]
  },
  {
    id: 20,
    mileMarker: 19,
    category: "PROJECTS",
    title: "Debugging Stale Data in React: Lessons from useEffect",
    excerpt: "How a customer list that showed outdated plans helped me understand dependency arrays, asynchronous requests, and keeping the interface in sync.",
    image: clocksoutofsync,
    imageAlt: "laptop and notebook with mountain backdrop",
    elevation: "1,450 ft",
    readTime: "4 MIN READ",
    comments: 0,
    featured: false,
    date: "December 28, 2026",
    slug: "react-stale-data-useeffect",
    content: [
      {
        type: "paragraph",
        text: "A second Calico dashboard assignment involved a customer list that showed old plan information after an edit. The screen also flashed during loading, and the API logs showed repeated requests."
      },
      {
        type: "paragraph",
        text: "I had used useEffect to fetch data in several projects before this assignment. This time I needed to look much more closely at when the effect ran, what triggered it, and how a response made its way back into React state."
      },
      {
        type: "heading",
        id: "a-dependency-array-is-a-schedule-for-synchronization",
        text: "A dependency array is a schedule for synchronization"
      },
      {
        type: "paragraph",
        text: "An effect does not automatically know which values should make it run again. React compares the dependencies I provide and uses those values to determine when the effect needs to synchronize again."
      },
      {
        type: "paragraph",
        text: "An effect without a dependency array runs after each committed render. An empty array generally means the effect runs on mount, while an array containing customerId makes it run on mount and when customerId changes. Development Strict Mode can also perform an extra setup and cleanup cycle."
      },
      {
        type: "paragraph",
        text: "I learned not to treat an empty array as a quick fix for duplicate requests. The dependencies need to represent the values the effect actually uses."
      },
      {
        type: "heading",
        id: "saving-information-is-not-the-same-as-displaying-it",
        text: "Saving information is not the same as displaying it"
      },
      {
        type: "paragraph",
        text: "When a customer changes plans, there are two separate pieces of work. First, the new information has to be saved successfully. Then the React interface needs to reflect the saved result."
      },
      {
        type: "paragraph",
        text: "If the selected customer ID stays the same, an effect that only depends on that ID will not automatically fetch the new plan. The interface may still hold its original data."
      },
      {
        type: "paragraph",
        text: "Depending on the application's design, I can update local state from the successful server response or explicitly reload the affected data. The important part is making sure the UI and the source of truth agree, instead of assuming the edit will cause a separate list to refresh."
      },
      {
        type: "heading",
        id: "when-requests-finish-in-the-wrong-order",
        text: "When requests finish in the wrong order"
      },
      {
        type: "paragraph",
        text: "One of the most useful concepts I learned was a race condition. Imagine selecting Alice and then quickly selecting Bob. Alice's request might take longer and finish after Bob's request, even though it started first."
      },
      {
        type: "paragraph",
        text: "If both responses are allowed to update the same state, Alice's late response can overwrite Bob's information."
      },
      {
        type: "paragraph",
        text: "An effect cleanup can mark the earlier request as outdated, for example by setting an ignore flag. The response checks that flag before updating state. Another option, where supported, is AbortController to cancel the obsolete request. The goal is to prevent a response for an old selection from replacing current data."
      },
      {
        type: "heading",
        id: "loading-without-unnecessary-flashes",
        text: "Loading without unnecessary flashes"
      },
      {
        type: "paragraph",
        text: "I also learned to distinguish initial loading from refreshing data that is already on screen. If every unrelated render starts another request and resets the loading state, a working list can disappear and reappear."
      },
      {
        type: "paragraph",
        text: "Using meaningful dependencies, keeping existing information visible when appropriate, and only refreshing when necessary can make the experience less disruptive."
      },
      {
        type: "heading",
        id: "what-i-m-taking-forward",
        text: "What I’m taking forward"
      },
      {
        type: "paragraph",
        text: "I now approach a stale-data bug by tracing the sequence: what triggers the request, which data is saved, which state updates, and whether an older response can arrive later."
      },
      {
        type: "paragraph",
        text: "This was an important step in understanding React as more than a way to build components. It is also a way to coordinate changing information over time."
      }
    ]
  },
  {
    id: 21,
    mileMarker: 20,
    category: "PROJECTS",
    title: "Cleaning Up Dead Code Without Breaking an Application",
    excerpt: "What a dashboard cleanup assignment taught me about dependency tracing, unused packages, safe refactoring, and measuring bundle size.",
    image: trailthrumountains,
    imageAlt: "Mountain trail bridge used as the cover for my Twitter clone learning notes",
    elevation: "1,500 ft",
    readTime: "3 MIN READ",
    comments: 0,
    featured: false,
    date: "December 28, 2026",
    slug: "cleaning-up-dead-code",
    content: [
      {
        type: "paragraph",
        text: "One of the Calico dashboard assignments started with a list of files and npm packages that an automated scan suspected were unused. The codebase had gone through several design changes, and some pieces had been left behind."
      },
      {
        type: "paragraph",
        text: "The assignment was not to delete everything on the list. It was to verify what the application still needed, remove only what was genuinely unused, and leave the existing features working."
      },
      {
        type: "heading",
        id: "what-counts-as-dead-code",
        text: "What counts as dead code?"
      },
      {
        type: "paragraph",
        text: "Dead code is code that no longer participates in the application's behavior. It can include abandoned components, unused helpers, outdated styles, or packages left over from an earlier implementation."
      },
      {
        type: "paragraph",
        text: "A file that looks unused in a sidebar is not necessarily safe to remove. It could be referenced by a route, re-exported from an index file, dynamically imported, or used by a build configuration."
      },
      {
        type: "paragraph",
        text: "I learned to treat an automated scan as a starting point for investigation rather than a final answer."
      },
      {
        type: "heading",
        id: "following-the-references-before-deleting",
        text: "Following the references before deleting"
      },
      {
        type: "paragraph",
        text: "My approach to a suspected unused file is to search for its name, check its exports and imports, and follow those references through the project. A component imported only by another abandoned component may be part of an entire unused branch of code."
      },
      {
        type: "paragraph",
        text: "Packages need a similar check. I look for imports, build scripts, configuration files, and indirect usage before deciding whether a dependency belongs in package.json. A package can be necessary for development or building even when it never appears in a React component."
      },
      {
        type: "paragraph",
        text: "Using npm uninstall for an obsolete direct dependency also keeps the manifest and lockfile consistent."
      },
      {
        type: "heading",
        id: "understanding-the-build-size",
        text: "Understanding the build size"
      },
      {
        type: "paragraph",
        text: "Before this assignment, I paid more attention to the amount of code in my editor than the amount of JavaScript shipped to the browser. I learned that a production build can help reveal the cost of the application from a different perspective."
      },
      {
        type: "paragraph",
        text: "The cleanup assignment gave me a reason to compare build output. But a fair comparison needs the same build mode and the same size metric. Raw file size, gzip size, total output, and a single JavaScript chunk are not interchangeable."
      },
      {
        type: "paragraph",
        text: "Removing an unused file may not reduce the production bundle if the bundler was already excluding it. It can still make the project easier to navigate and maintain."
      },
      {
        type: "heading",
        id: "why-small-verifiable-changes-matter",
        text: "Why small, verifiable changes matter"
      },
      {
        type: "paragraph",
        text: "After removing code, I want to run the build and check the relevant screens and interactions. I also want to review the Git diff so I can explain precisely what changed and why."
      },
      {
        type: "paragraph",
        text: "I completed this cleanup on a dedicated branch, had the work reviewed, and merged it. That workflow was a reminder that improving an existing project involves communicating the reasoning behind the changes as well as writing code."
      },
      {
        type: "heading",
        id: "what-i-m-taking-forward",
        text: "What I’m taking forward"
      },
      {
        type: "paragraph",
        text: "I am learning that not every meaningful contribution involves adding a feature. Removing unnecessary complexity can be just as valuable when the changes are verified carefully."
      },
      {
        type: "paragraph",
        text: "The best cleanup is one where the application's users do not notice a broken feature, but the developers who maintain it have less obsolete code to work around."
      }
    ]
  },
  {
    id: 22,
    mileMarker: 21,
    category: "PROJECTS",
    title: "Why My React Search Box Was Lagging: A Lesson in Re-renders",
    excerpt: "How state colocation, React.memo, and useMemo helped me understand where React spends time rendering and how to reduce unnecessary work.",
    image: alpinedawnriver,
    imageAlt: "React project setup guide cover",
    elevation: "1,550 ft",
    readTime: "4 MIN READ",
    comments: 0,
    featured: false,
    date: "December 28, 2026",
    slug: "react-search-performance",
    content: [
      {
        type: "paragraph",
        text: "My most recent Calico dashboard assignment involved an activity feed with hundreds of events. Typing into the search box was noticeably slow because each keystroke could trigger work throughout the component tree."
      },
      {
        type: "paragraph",
        text: "The challenge was to improve responsiveness without changing the appearance or functionality of the feed. It gave me the opportunity to use three React performance techniques together and understand the different problem each one solves."
      },
      {
        type: "heading",
        id: "first-move-the-state-closer-to-where-it-is-used",
        text: "First, move the state closer to where it is used"
      },
      {
        type: "paragraph",
        text: "The search text was originally stored in ActivityPage. Each time the text changed, that state update caused the page to render again, along with its descendants unless React could skip their work."
      },
      {
        type: "paragraph",
        text: "I moved the search state into ActivityFeed, the component that actually needed it. This is called state colocation. Updating the search now does not, by itself, require ActivityPage to render again."
      },
      {
        type: "paragraph",
        text: "That was an important improvement, but ActivityFeed still needed to render for each keystroke. Its child rows could still perform unnecessary work."
      },
      {
        type: "heading",
        id: "second-prevent-unchanged-rows-from-rendering-unnecessarily",
        text: "Second, prevent unchanged rows from rendering unnecessarily"
      },
      {
        type: "paragraph",
        text: "I wrapped EventRow in React.memo. This allows React to skip rendering a row when its props have not changed, although the component can still render because of its own state or context updates."
      },
      {
        type: "paragraph",
        text: "This helped connect what I had learned about JavaScript reference equality with React performance. Two objects can contain identical values and still be different objects. Passing a newly created object or function to a memoized component on every render can defeat memoization."
      },
      {
        type: "paragraph",
        text: "The feed still needs to add or remove rows as the search results change. The goal is not to stop all renders. It is to avoid repeating work for rows that remain present with unchanged props."
      },
      {
        type: "heading",
        id: "third-avoid-repeating-a-calculation-unnecessarily",
        text: "Third, avoid repeating a calculation unnecessarily"
      },
      {
        type: "paragraph",
        text: "I also used useMemo for the filtering calculation. Filtering hundreds of events produces a new result array. If the list or search text changes, the application needs to calculate that result again."
      },
      {
        type: "paragraph",
        text: "With useMemo, React can reuse the previous result on a subsequent render when the dependencies have not changed. This is different from React.memo, which concerns component rendering."
      },
      {
        type: "paragraph",
        text: "I learned that useMemo does not make a new search query free. Each new search value still needs to be evaluated. It helps avoid repeating the same calculation when the component renders for another reason."
      },
      {
        type: "heading",
        id: "measuring-instead-of-guessing",
        text: "Measuring instead of guessing"
      },
      {
        type: "paragraph",
        text: "I used temporary console logs to see when ActivityFeed and individual EventRow components rendered and when filtering ran. This made the otherwise invisible React work much easier to follow."
      },
      {
        type: "paragraph",
        text: "Render counts can help explain what is happening, but they are not the same as execution time. To measure responsiveness more directly, I would use the React DevTools Profiler, test the same interactions with the same data, and compare the results. Development and production conditions should not be mixed."
      },
      {
        type: "heading",
        id: "what-i-m-taking-forward",
        text: "What I’m taking forward"
      },
      {
        type: "paragraph",
        text: "I used to reach for performance tools as a possible fix when an interface felt slow. Now I have a better way to investigate: identify where the state lives, see which components render, and determine which calculations are being repeated."
      },
      {
        type: "paragraph",
        text: "The biggest lesson was not that every component should be memoized. It was that performance improvements work best when they target a specific, measurable source of unnecessary work."
      }
    ]
  },
]
