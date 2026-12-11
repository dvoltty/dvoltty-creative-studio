(function () {
  "use strict";
  const path = (location.pathname.split("/").filter(Boolean)[0] || "").toLowerCase();
  const common = [
    ["How do I get started?", "Read the information on this website and use the registration, sign-in or contact option shown for the service you need. If a feature is not yet available, contact the support number shown on this page."],
    ["I cannot sign in. What should I do?", "Check that you are using the correct email address and password, confirm your internet connection, and try the password-recovery option if one is provided. If the problem continues, contact support and include the page you were trying to access. Never send your password or verification code to anyone."],
    ["I have forgotten my password. Can it be recovered?", "Use the Forgot password or password-reset link on the sign-in page, if available. Check your inbox and spam folder for the reset email. If no reset option is shown, contact support for assistance."],
    ["Can I use the website on my phone?", "Yes. Open the website in an up-to-date mobile browser. If your browser offers an Install app or Add to Home Screen option, you can use it for quicker access."],
    ["The website is not loading or a feature is not responding. How do I fix it?", "Check your internet connection, refresh the page, and try an updated browser. If the issue remains, clear the site's cached files or try a private window, then contact support with the page address and a short description of what happened."],
    ["How do I contact support?", "Use the phone or WhatsApp contact displayed on this website. When reporting a problem, describe the feature, the page address and the message you see. Do not share passwords, one-time codes or payment-card details."]
  ];
  const data = {
    "dvoltty-creative-studio": {
      title: "DVOLTTY Creative Studio — FAQs",
      intro: "Answers about our creative, branding and digital services.",
      items: [
        ["What services does DVOLTTY Creative Studio provide?", "We provide creative and digital services including graphics design, branding and website design. Contact us with your project brief so we can confirm the right service and scope."],
        ["How do I request a design or website?", "Send your project details through the enquiry option on the website or WhatsApp +234 907 888 4689. Include your preferred style, required deliverables, deadline and any reference materials."],
        ["How much does a project cost?", "Pricing depends on the service, complexity, deliverables and timeline. Request a quote before work begins so the agreed scope and price are clear."],
        ["When should I make payment?", "Please confirm the agreed price, deliverables and payment instructions with DVOLTTY before making payment. Do not pay an unverified third party."],
        ["Can I request revisions?", "Revision arrangements depend on the agreed project package. Confirm the number and scope of revisions before work starts."],
        ["How can I contact DVOLTTY?", "WhatsApp: +234 907 888 4689. Email: dvoltty@gmail.com."]
      ]
    },
    "dima-register": {
      title: "DIMA REGISTER — FAQs",
      intro: "Help with assessments, registration, past questions and learning progress.",
      items: [
        ["What is DIMA REGISTER?", "DIMA REGISTER is a digital assessment and learning environment for computer-based tests, past questions, assignments, classwork and student progress."],
        ["Who can use the platform?", "Students and learners who have access to the relevant registration or learning activity can use the features made available on the portal."],
        ["How do I register or access my account?", "Use the registration or sign-in instructions shown on the portal. If you were invited by a school or teacher, use the account details or access instructions they provided."],
        ["What should I do if a test does not load?", "Check your connection, refresh once, and reopen the test. If a timed assessment is in progress, avoid repeatedly refreshing; contact your teacher or support immediately and explain what happened."],
        ["Can I see my scores and progress?", "Where results and progress have been enabled for your account, sign in and open the relevant assessment or progress area. Ask your teacher or administrator if a result is not visible."],
        ["How do I report an incorrect question or score?", "Record the subject, assessment name, question number and a brief explanation, then send those details to your teacher or platform support for review."]
      ]
    },
    "dima-groom": {
      title: "RIPPLE by DIMA — FAQs",
      intro: "Guidance for learners, educators and virtual-classroom participants.",
      items: [
        ["What is RIPPLE by DIMA?", "RIPPLE by DIMA is the DIMA learning and virtual-classroom project, being developed from the earlier DIMA GROOM platform. Its intended focus is online learning, collaboration and live learning sessions."],
        ["Who is the platform for?", "The platform is intended for learners, educators and institutions that want to support digital learning and collaboration."],
        ["How do I create or access an account?", "Use the account registration or sign-in page when it is available. Follow the email verification instructions and keep your login details private."],
        ["Can I join a virtual class?", "Use the class or meeting access details provided by your educator or institution. Availability depends on the classroom features enabled for your account."],
        ["I cannot join a session. What should I check?", "Confirm the session link, start time and account access with the host. Allow microphone and camera permissions when prompted, and check your internet connection and browser."],
        ["Are courses, assignments and examinations available?", "These are planned learning areas of the platform. The features visible to you depend on the current release and your account permissions."]
      ]
    },
    "dima-campus-": {
      title: "DIMA CAMPUS — FAQs",
      intro: "Answers for students using the DIMA student learning and community platform.",
      items: [
        ["What is DIMA CAMPUS?", "DIMA CAMPUS is a student-focused learning and community platform bringing together learning resources, CBT practice, past questions, scholarships and campus connections."],
        ["Who can join DIMA CAMPUS?", "Students and young people interested in learning, campus connections and entrepreneurship can explore the services made available on the platform."],
        ["How do I access learning resources?", "Open the relevant learning or resource area and follow its access instructions. Some resources may require an account or may be provided by a tutor or institution."],
        ["Can I connect with tutors or other students?", "Use the community and tutor features when they are available on the site. Respect other members and do not share private account information."],
        ["How can I contribute a resource or report an issue?", "Contact the platform team with the resource title, source and a short explanation. Only share material you have permission to distribute."],
        ["I cannot access a page or feature. What should I do?", "Refresh the page, check your connection and sign in again if required. If the problem continues, contact support with the page address and a description."]
      ]
    },
    "dimatr.ee": {
      title: "DIMA TREES — FAQs",
      intro: "Learn how to navigate the DIMA digital ecosystem.",
      items: [
        ["What is DIMA TREES?", "DIMA TREES is the gateway to the DIMA digital ecosystem, bringing together information about its education, student community, creative media, AI learning, assessment and virtual-classroom projects."],
        ["How do I find the right DIMA platform?", "Choose the platform or service that matches your goal from the links and descriptions on this website. Each service may have its own account and access requirements."],
        ["Do I need one account for every DIMA service?", "Account arrangements may differ between platforms. Follow the sign-in instructions on the specific service you want to use."],
        ["Are all listed platforms fully available?", "Features and availability can differ by platform and release. Check the individual platform for its current access options and announcements."],
        ["How do I report a broken link?", "Send the name of the platform and the broken link to support so it can be checked and corrected."],
        ["How can I contact DIMA?", "Use the phone or WhatsApp contact displayed on this website and state which DIMA platform you need help with."]
      ]
    },
    "concord-ai-by-dima": {
      title: "CONCORD AI by DIMA — FAQs",
      intro: "Help with AI learning, exam preparation and account access.",
      items: [
        ["What is CONCORD AI?", "CONCORD AI by DIMA is an AI learning companion designed to support learners preparing for examinations such as JAMB, WAEC, NECO and Post-UTME."],
        ["How should I ask the AI a question?", "Write a clear question and include the subject, topic and level of detail you need. For a better explanation, ask the assistant to show the steps or give an example."],
        ["Can I rely on every AI answer?", "AI can make mistakes. Check important facts, calculations, dates and exam answers against trusted textbooks, teachers and official materials. Treat the assistant as a study aid, not an official examination authority."],
        ["Can CONCORD AI help me prepare for exams?", "It can help explain topics, practise questions and support revision. Your available tools and subjects depend on the current version of the platform."],
        ["The AI is not responding or gives an error. What should I do?", "Check your internet connection, refresh the page and try a shorter, clearer prompt. If the error continues, contact support and include the error message without sharing private credentials."],
        ["How do I protect my account?", "Use a unique password, keep email verification codes private and sign out on shared devices. Never send your password or one-time code to someone claiming to be support."]
      ]
    },
    "ripple-by-dima": {
      title: "RIPPLE by DIMA — FAQs",
      intro: "Answers about creative media and digital growth services.",
      items: [
        ["What is RIPPLE by DIMA?", "This website presents a creative media and digital growth studio helping brands communicate clearly, build a consistent identity and connect with their audiences."],
        ["What services can I enquire about?", "You can enquire about the creative and digital services described on this website. Send a short brief explaining your goals and the deliverables you need."],
        ["How do I request a quote?", "Use the enquiry or contact option on this website. Include your business or project name, goals, preferred timeline and any relevant references."],
        ["How long will my project take?", "Timelines depend on the scope, complexity and feedback process. A delivery estimate should be agreed before work begins."],
        ["Can I request changes to delivered work?", "Revision terms depend on the agreed project scope. Confirm the revision process and any additional charges before approving the project."],
        ["How do I contact the team?", "Use the contact details displayed on this website and include a clear description of the service you are enquiring about."]
      ]
    },
    "blueoncetv-": {
      title: "BLUEONCETV — FAQs",
      intro: "Answers about advertising, media, entertainment and creative services.",
      items: [
        ["What is BLUEONCETV?", "BLUEONCETV is a Nigerian digital media and creative platform covering entertainment, entrepreneurship, sports, relationships and lifestyle, alongside advertising and brand-promotion services."],
        ["What services can I book?", "Services include advertising and brand promotions, graphics design and branding, video editing and production, content creation, social media management, entertainment and music promotions, business promotions, website design, event publicity and media relations."],
        ["How do I advertise my business?", "Contact BLUEONCETV with your business name, product or service, target audience, campaign goal, preferred dates and the content you want promoted. The team can then confirm the available promotion options and price."],
        ["How do I submit content or a promotion request?", "Send the content or campaign brief through the contact option on the website or WhatsApp. Make sure you own the content or have permission to share it."],
        ["How much do promotions and creative services cost?", "Pricing depends on the service, campaign duration, audience requirements and deliverables. Request and confirm a quote before payment or publication."],
        ["How can I join or follow BLUEONCETV?", "Use the join or follow links shown on the website. For WhatsApp enquiries, contact +234 915 285 8372."]
      ]
    },
  };
  const entry = data[path] || null;
  const isStudio = location.hostname === "dvoltty.github.io" && path === "dvoltty-creative-studio";
  const faq = entry || (isStudio ? data["dvoltty-creative-studio"] : null);
  if (!faq || document.getElementById("frequently-asked-questions")) return;
  const add = () => {
    if (!document.body || document.getElementById("frequently-asked-questions")) return;
    const section = document.createElement("section");
    section.id = "frequently-asked-questions";
    section.setAttribute("aria-labelledby", "site-faq-heading");
    section.className = "site-faq-section";
    const wrap = document.createElement("div");
    wrap.className = "site-faq-wrap";
    const heading = document.createElement("div");
    heading.className = "site-faq-heading";
    const eyebrow = document.createElement("p");
    eyebrow.className = "site-faq-eyebrow";
    eyebrow.textContent = "HELP & INFORMATION";
    const title = document.createElement("h2");
    title.id = "site-faq-heading";
    title.textContent = faq.title;
    const intro = document.createElement("p");
    intro.textContent = faq.intro;
    heading.append(eyebrow, title, intro);
    const grid = document.createElement("div");
    grid.className = "site-faq-grid";
    faq.items.concat(common).forEach(([question, answer]) => {
      const details = document.createElement("details");
      details.className = "site-faq-item";
      const summary = document.createElement("summary");
      summary.textContent = question;
      const paragraph = document.createElement("p");
      paragraph.textContent = answer;
      details.append(summary, paragraph);
      grid.append(details);
    });
    wrap.append(heading, grid);
    section.append(wrap);
    const footer = document.querySelector("footer");
    if (footer && footer.parentNode) footer.parentNode.insertBefore(section, footer);
    else document.body.append(section);
    const style = document.createElement("style");
    style.textContent = ".site-faq-section{padding:64px 20px;background:#f5f7fb;color:#172033}.site-faq-wrap{max-width:1100px;margin:0 auto}.site-faq-heading{text-align:center;max-width:760px;margin:0 auto 30px}.site-faq-eyebrow{margin:0 0 8px;color:#a87918;font-weight:800;letter-spacing:.12em;text-transform:uppercase;font-size:12px}.site-faq-heading h2{margin:0 0 12px;font-size:clamp(26px,4vw,38px);color:#14233d}.site-faq-heading>p:last-child{margin:0;color:#5e6878;line-height:1.7}.site-faq-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));gap:12px}.site-faq-item{background:#fff;border:1px solid #e2e7ef;border-radius:14px;padding:17px 19px;box-shadow:0 4px 14px rgba(20,35,61,.04)}.site-faq-item summary{cursor:pointer;font-weight:750;color:#172b4d;line-height:1.5}.site-faq-item summary:focus-visible{outline:3px solid #8bbcff;outline-offset:4px;border-radius:4px}.site-faq-item p{margin:12px 0 0;color:#5b6678;line-height:1.75}";
    document.head.append(style);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", add, { once: true });
  else add();
})();