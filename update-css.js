const fs = require('fs');

const originalCssPath = 'c:/Users/Administrator/Documents/Keepa/front-end projects/portfolio/style.css';
const builderCssPath = 'c:/Users/Administrator/Desktop/Portfoliomaker-main/style.css';
const scriptJsPath = 'c:/Users/Administrator/Desktop/Portfoliomaker-main/script.js';

let css = fs.readFileSync(originalCssPath, 'utf8');

// The simplest way to scope is manually adding `.portfolio-web-output ` before selectors 
// that don't already have it. 
// For safety, let's use a very basic regex parser for CSS:
let scopedLines = [];
let insideBlock = false;
let blockContent = [];
let selectorBuffer = '';

for (let i = 0; i < css.length; i++) {
    const char = css[i];
    if (char === '{') {
        let sel = selectorBuffer.trim();
        // check if media query
        if (sel.startsWith('@')) {
            scopedLines.push(sel + ' {');
        } else {
            // scope comma separated selectors
            let scopedSel = sel.split(',').map(s => {
                s = s.trim();
                return '.portfolio-web-output ' + s;
            }).join(', ');
            scopedLines.push(scopedSel + ' {');
        }
        insideBlock = true;
        blockContent = [];
        selectorBuffer = '';
    } else if (char === '}') {
        scopedLines.push(blockContent.join('') + '}');
        insideBlock = false;
        selectorBuffer = '';
    } else {
        if (insideBlock) {
            blockContent.push(char);
        } else {
            selectorBuffer += char;
        }
    }
}

let scopedCSSResult = scopedLines.join('\n');
scopedCSSResult = scopedCSSResult.replace(/\.portfolio-web-output \.portfolio-web-output/g, '.portfolio-web-output');
// Handle @media queries properly - the inner selectors also needed scoping, 
// but in the original CSS, the @media block only has #home, .home-img, #about, .about-content, .contact-right.
scopedCSSResult = scopedCSSResult.replace(/@media screen and \(max-width: 1200px\) \{/g, '@media screen and (max-width: 1200px) {');

// Clean up: 
// The naive parser works, except inner selectors in @media aren't parsed as rules.
// Let's just do a simpler string replacement for @media contents since they are at the end:
let finalScopedCss = scopedCSSResult.replace(/@media screen and \(max-width: 1200px\) \{([\s\S]*)\}/, (match, inner) => {
    let scopedInner = inner.replace(/#home/g, '.portfolio-web-output #home')
        .replace(/\.home-img/g, '.portfolio-web-output .home-img')
        .replace(/#about/g, '.portfolio-web-output #about')
        .replace(/\.about-content/g, '.portfolio-web-output .about-content')
        .replace(/\.contact-right/g, '.portfolio-web-output .contact-right');
    return `@media screen and (max-width: 1200px) {${scopedInner}}`;
});
// also remove scoping from @import
finalScopedCss = finalScopedCss.replace('.portfolio-web-output /* UNIVERSAL', '/* UNIVERSAL');

// Replace the scoped CSS in style.css:
let builderCss = fs.readFileSync(builderCssPath, 'utf8');
const regex = /\/\* --- NIEVANIK PORTFOLIO STYLES \(Scoped\) ---\*\/[\s\S]*$/;
let idx = builderCss.indexOf('/* --- NIEVANIK PORTFOLIO STYLES (Scoped) --- */');
if (idx !== -1) {
    builderCss = builderCss.substring(0, idx + 48) + '\n' + finalScopedCss;
} else {
    builderCss = builderCss + '\n/* --- NIEVANIK PORTFOLIO STYLES (Scoped) --- */\n' + finalScopedCss;
}
fs.writeFileSync(builderCssPath, builderCss);

// Replace the CSS inside script.js generateCSS()
let scriptJs = fs.readFileSync(scriptJsPath, 'utf8');
// we want to put the original `css` file with fonts inside `generateCSS() { return \` ... \` }`
const newGenerateCss = `    function generateCSS() {
        return \`
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');
${css.replace(/`/g, '\\`')}
        \`;
    }`;
scriptJs = scriptJs.replace(/    function generateCSS\(\) \{[\s\S]*?    \}/, newGenerateCss);
fs.writeFileSync(scriptJsPath, scriptJs);
console.log('Update script successful');
