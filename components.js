// Reusable Header Component
function createHeader(currentPage = '') {
    return `
        <!-- Header -->
        <div class="box-border content-stretch flex items-start justify-between px-[150px] py-5 relative shrink-0 w-full border-b-2 border-[#dad4cc]" data-name="Header" data-node-id="84:103">
            <a href="index.html" class="content-stretch flex gap-8 items-center justify-center relative shrink-0" data-name="Icon Group" data-node-id="84:104">
                <div class="bg-center bg-cover bg-no-repeat shrink-0 size-[60px]" data-name="g2 1" data-node-id="84:105" style="background-image: url('http://localhost:3845/assets/7ebb7b93933ebb384475def95a3523e5e239ea1b.png')"></div>
                <div class="font-medium leading-[0] not-italic relative shrink-0 text-[#1f1f1f] text-[20px] text-nowrap tracking-[-0.1px]" data-node-id="84:106">
                    <p class="leading-[1.4] whitespace-pre">Serge Ouditt</p>
                </div>
                <div class="content-stretch flex gap-6 items-center justify-start relative shrink-0" data-name="Business Icons" data-node-id="84:107">
                    <div class="bg-center bg-cover bg-no-repeat h-[42px] shrink-0 w-[39.207px]" data-name="remax1 1" data-node-id="84:108" style="background-image: url('http://localhost:3845/assets/7b4e5b5d3c737a2db62d9ee4e9d94f1325e1251e.png')"></div>
                    <div class="bg-center bg-cover bg-no-repeat shrink-0 size-8" data-name="brick1 1" data-node-id="84:109" style="background-image: url('http://localhost:3845/assets/0ad45cd905c7a9b2cbe3f0504695a760ed217367.png')"></div>
                </div>
            </a>
            <div class="box-border content-stretch flex gap-8 items-center justify-start px-5 py-0 relative self-stretch shrink-0" data-name="Navbar" data-node-id="84:110">
                <a href="index.html" class="font-normal leading-[0] not-italic relative shrink-0 ${currentPage === 'home' ? 'text-[#c6a77f]' : 'text-[#000000] hover:text-[#c6a77f]'} text-[16px] text-nowrap transition-colors" data-node-id="84:111">
                    <p class="leading-[1.5] whitespace-pre">Home</p>
                </a>
                <a href="portfolio.html" class="font-normal leading-[0] not-italic relative shrink-0 ${currentPage === 'portfolio' ? 'text-[#c6a77f]' : 'text-[#000000] hover:text-[#c6a77f]'} text-[16px] text-nowrap transition-colors" data-node-id="84:112">
                    <p class="leading-[1.5] whitespace-pre">Portfolio</p>
                </a>
                <a href="about.html" class="font-normal leading-[0] not-italic relative shrink-0 ${currentPage === 'about' ? 'text-[#c6a77f]' : 'text-[#000000] hover:text-[#c6a77f]'} text-[16px] text-nowrap transition-colors" data-node-id="84:113">
                    <p class="leading-[1.5] whitespace-pre">About</p>
                </a>
                <a href="contact.html" class="font-normal leading-[0] not-italic relative shrink-0 ${currentPage === 'contact' ? 'text-[#c6a77f]' : 'text-[#000000] hover:text-[#c6a77f]'} text-[16px] text-nowrap transition-colors" data-node-id="84:114">
                    <p class="leading-[1.5] whitespace-pre">Contact</p>
                </a>
                <a href="market-insights.html" class="font-normal leading-[0] not-italic relative shrink-0 ${currentPage === 'market-insights' ? 'text-[#c6a77f]' : 'text-[#000000] hover:text-[#c6a77f]'} text-[16px] text-nowrap transition-colors" data-node-id="84:115">
                    <p class="leading-[1.5] whitespace-pre">Market Insights</p>
                </a>
                <a href="contact.html" class="bg-[#c6a77f] hover:bg-[#b8986f] box-border content-stretch flex gap-2 items-center justify-center overflow-clip px-6 py-4 relative rounded-[9999px] shrink-0 transition-colors" data-node-id="84:116">
                    <div class="font-normal leading-[0] not-italic relative shrink-0 text-[#1f1f1f] text-[13px] text-nowrap tracking-[0.13px]" data-node-id="84:117">
                        <p class="leading-[1.6] whitespace-pre">Get in touch</p>
                    </div>
                </a>
            </div>
        </div>
    `;
}

// Reusable Footer Component
function createFooter() {
    return `
        <!-- Footer -->
        <div class="content-stretch flex flex-col gap-[50px] items-center justify-start relative shrink-0 w-full border border-[#000000]" data-name="Footer" data-node-id="84:208">
            <div class="bg-[#ebe8de] box-border content-stretch flex flex-col gap-2 items-start justify-center px-[150px] py-12 relative shrink-0 w-full" data-name="Section" data-node-id="84:209">
                <div class="content-stretch flex flex-col gap-10 items-start justify-start relative rounded-lg shrink-0 w-full" data-name="Layout" data-node-id="84:210">
                    <div class="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Link Group" data-node-id="84:211">
                        <div class="content-stretch flex flex-col items-start justify-between relative self-stretch shrink-0" data-name="Nav Links" data-node-id="84:212">
                            <div class="content-stretch flex gap-2 items-center justify-center relative shrink-0" data-node-id="84:213">
                                <div class="bg-center bg-cover bg-no-repeat shrink-0 size-[65px]" data-name="g2 1" data-node-id="84:214" style="background-image: url('http://localhost:3845/assets/7ebb7b93933ebb384475def95a3523e5e239ea1b.png')"></div>
                                <div class="font-medium leading-[0] not-italic relative shrink-0 text-[#000000] text-[20px] text-nowrap tracking-[-0.1px]" data-node-id="84:215">
                                    <p class="leading-[1.4] whitespace-pre">Serge Ouditt</p>
                                </div>
                            </div>
                            <div class="content-stretch flex font-normal gap-8 items-center justify-start leading-[0] not-italic relative shrink-0 text-[#000000] text-[16px] text-nowrap" data-name="Navbar" data-node-id="84:216">
                                <a href="index.html" class="relative shrink-0 hover:text-[#c6a77f] transition-colors" data-node-id="84:217">
                                    <p class="leading-[1.5] text-nowrap whitespace-pre">Home</p>
                                </a>
                                <a href="portfolio.html" class="relative shrink-0 hover:text-[#c6a77f] transition-colors" data-node-id="84:218">
                                    <p class="leading-[1.5] text-nowrap whitespace-pre">Portfolio</p>
                                </a>
                                <a href="about.html" class="relative shrink-0 hover:text-[#c6a77f] transition-colors" data-node-id="84:219">
                                    <p class="leading-[1.5] text-nowrap whitespace-pre">About</p>
                                </a>
                                <a href="contact.html" class="relative shrink-0 hover:text-[#c6a77f] transition-colors" data-node-id="84:220">
                                    <p class="leading-[1.5] text-nowrap whitespace-pre">Contact</p>
                                </a>
                                <a href="market-insights.html" class="relative shrink-0 hover:text-[#c6a77f] transition-colors" data-node-id="84:221">
                                    <p class="leading-[1.5] text-nowrap whitespace-pre">Market Insights</p>
                                </a>
                            </div>
                        </div>
                        <div class="content-stretch flex flex-col gap-4 items-start justify-start relative shrink-0" data-name="CTA" data-node-id="84:222">
                            <div class="font-normal leading-[0] not-italic relative shrink-0 text-[#000000] text-[25px] text-nowrap tracking-[-0.25px]" data-node-id="84:223">
                                <p class="leading-[1.3] whitespace-pre">Let's bring your space to life</p>
                            </div>
                            <a href="contact.html" class="bg-[#c6a77f] hover:bg-[#b8986f] box-border content-stretch flex gap-2 items-center justify-center overflow-clip px-6 py-4 relative rounded-[9999px] shrink-0 transition-colors" data-name="Footer CTA Button" data-node-id="84:224">
                                <div class="font-normal leading-[0] not-italic relative shrink-0 text-[#1f1f1f] text-[13px] text-nowrap tracking-[0.13px]" data-node-id="84:225">
                                    <p class="leading-[1.6] whitespace-pre">Get in touch</p>
                                </div>
                            </a>
                        </div>
                    </div>
                    <div class="content-stretch flex flex-col gap-4 items-start justify-start relative shrink-0 w-full" data-node-id="84:226">
                        <div class="h-0 relative shrink-0 w-[1140px]" data-node-id="84:227">
                            <div class="absolute bottom-0 left-0 right-0 top-[-1px]">
                                <img alt="" class="block max-w-none size-full" src="http://localhost:3845/assets/3abdae7f017830a8bc0eab07f2378c942cfbb467.svg" />
                            </div>
                        </div>
                        <div class="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Copyright Notice" data-node-id="84:228">
                            <div class="font-normal leading-[0] not-italic relative shrink-0 text-[#6b6b6b] text-[13px] text-nowrap tracking-[0.13px]" data-node-id="84:229">
                                <p class="leading-[1.6] whitespace-pre">© Serge Ouditt. All rights reserved. | Powered by Genie Digital Solutions 2025</p>
                            </div>
                            <div class="content-stretch flex gap-2 items-center justify-center relative shrink-0" data-name="Social Icons" data-node-id="84:230">
                                <div class="bg-center bg-cover bg-no-repeat shrink-0 size-12" data-name="image 85" data-node-id="84:231" style="background-image: url('http://localhost:3845/assets/33f315e63e32241354f56d3a0815fec49ea41487.png')"></div>
                                <div class="content-stretch flex gap-2 items-start justify-start relative shrink-0" data-node-id="84:232">
                                    <div class="bg-center bg-cover bg-no-repeat shrink-0 size-11" data-name="image 86" data-node-id="84:233" style="background-image: url('http://localhost:3845/assets/ca7ca72d4043502b9aff8eb54c52d6fcbc7feef5.png')"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Initialize components when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Insert header if placeholder exists
    const headerPlaceholder = document.getElementById('header-placeholder');
    if (headerPlaceholder) {
        const currentPage = headerPlaceholder.getAttribute('data-current-page') || '';
        headerPlaceholder.innerHTML = createHeader(currentPage);
    }
    
    // Insert footer if placeholder exists
    const footerPlaceholder = document.getElementById('footer-placeholder');
    if (footerPlaceholder) {
        footerPlaceholder.innerHTML = createFooter();
    }
});