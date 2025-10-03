
        document.addEventListener('DOMContentLoaded', () => {
            // Scroll to top functionality
            const scrollBtn = document.querySelector('.scroll-top');
            
            const toggleScrollButton = () => {
                if (window.scrollY > 200) {
                    scrollBtn.classList.add('visible');
                } else {
                    scrollBtn.classList.remove('visible');
                }
            };

            window.addEventListener('scroll', toggleScrollButton);
            
            scrollBtn.addEventListener('click', () => {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });

            // Add copy buttons to all <pre> blocks
            document.querySelectorAll('pre').forEach(pre => {
                const button = document.createElement('button');
                button.className = 'copy-button';
                button.textContent = 'Copy';
                button.setAttribute('aria-label', 'Copy code to clipboard');

                button.addEventListener('click', () => {
                    // Get the text content of the <code> inside <pre>
                    const codeElement = pre.querySelector('code');
                    const textToCopy = codeElement ? codeElement.textContent : pre.textContent;

                    navigator.clipboard.writeText(textToCopy).then(() => {
                        button.textContent = 'Copied!';
                        button.classList.add('copied');
                        setTimeout(() => {
                            button.textContent = 'Copy';
                            button.classList.remove('copied');
                        }, 2000);
                    }).catch(err => {
                        console.error('Failed to copy text: ', err);
                        button.textContent = 'Error';
                        setTimeout(() => {
                            button.textContent = 'Copy';
                        }, 2000);
                    });
                });

                pre.style.position = 'relative'; // Ensure positioning context for button
                pre.appendChild(button);
            });
        });
 