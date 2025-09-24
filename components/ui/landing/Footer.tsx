export default function Footer() {
    return (
        <footer className="w-full bg-white py-[100px]">
            <div className="max-w-[1440px] mx-auto px-5 md:px-[140px]">

                {/* Footer Content */}
                <div className="flex flex-col lg:flex-row justify-between items-start gap-10 mb-5">

                    {/* Brand Description */}
                    <div className="flex flex-col gap-10 max-w-[285px]">
                        <p className="text-base font-medium leading-[120%] tracking-aurora-sm text-aurora-gray-500">
                            Our Project Solves The Problem While Helping the People.
                        </p>
                    </div>

                    {/* Contact Info */}
                    <div className="flex flex-col gap-10">
                        <h3 className="text-xl font-medium leading-[100%] tracking-aurora-xl text-aurora-blue-primary">
                            Contact
                        </h3>
                        <div className="flex flex-col gap-3">
              <span className="text-base font-medium leading-[100%] tracking-aurora-lg text-aurora-gray-500">
                +91 XXXX-XXXXX
              </span>
                            <span className="text-base font-medium leading-[100%] tracking-aurora-lg text-aurora-gray-500">
                hacknode@gmail.com
              </span>
                            <span className="text-base font-medium leading-[100%] tracking-aurora-lg text-aurora-gray-500">
                Punjab, INDIA
              </span>
                        </div>
                    </div>

                    {/* Navigation */}
                    <div className="flex flex-col gap-10">
                        <h3 className="text-xl font-medium leading-[100%] tracking-aurora-xl text-aurora-blue-primary">
                            Navigation
                        </h3>
                        <div className="flex flex-col gap-3">
                            <a href="#" className="text-base font-medium leading-[100%] tracking-aurora-lg text-aurora-gray-500 hover:text-aurora-blue-primary transition-colors">
                                Home
                            </a>
                            <a href="#" className="text-base font-medium leading-[100%] tracking-aurora-lg text-aurora-gray-500 hover:text-aurora-blue-primary transition-colors">
                                About
                            </a>
                            <a href="#" className="text-base font-medium leading-[100%] tracking-aurora-lg text-aurora-gray-500 hover:text-aurora-blue-primary transition-colors">
                                Features
                            </a>
                        </div>
                    </div>

                    {/* Newsletter */}
                    <div className="flex flex-col gap-10 max-w-[317px]">
                        <h3 className="text-xl font-medium leading-[100%] tracking-aurora-xl text-aurora-blue-primary">
                            Stay in the Loop
                        </h3>
                        <div className="flex flex-col gap-5">
                            <p className="text-base font-normal leading-[100%] tracking-aurora-sm text-aurora-gray-500">
                                Get the latest Problems, updates, and Earn Solana in your wallet.
                            </p>

                            {/* Newsletter Form */}
                            <div className="flex items-center h-11 p-1 pr-1 pl-3 rounded-xl bg-aurora-gray-100">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="flex-1 text-sm font-normal leading-[100%] tracking-aurora-xs text-aurora-gray-500 bg-transparent outline-none placeholder:text-aurora-gray-500"
                                />
                                <button className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-aurora-blue-primary text-white text-sm font-medium leading-[100%] tracking-aurora-xs hover:opacity-90 transition-opacity">
                                    Subscribe
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <div className="h-0.5 w-full rounded bg-aurora-gray-300 mb-5"></div>

                {/* Footer Bottom */}
                <div className="flex flex-col sm:flex-row justify-between items-center gap-5">

                    {/* Copyright */}
                    <span className="text-sm font-normal leading-[100%] tracking-aurora-xs text-aurora-gray-500">
            Copyright © 2025 Aurora. All rights reserved.
          </span>

                    {/* Social Icons */}
                    <div className="flex items-center gap-5">

                        {/* YouTube */}
                        <a href="#" className="w-5 h-5 hover:opacity-70 transition-opacity">
                            <svg viewBox="0 0 20 20" fill="none" className="w-full h-full">
                                <path d="M19.6016 5.15459C19.4885 4.7291 19.2657 4.34077 18.9554 4.02847C18.6451 3.71617 18.2582 3.49084 17.8334 3.37504C16.2698 2.95459 10.0198 2.95459 10.0198 2.95459C10.0198 2.95459 3.76978 2.95459 2.20614 3.37504C1.78138 3.49084 1.39449 3.71617 1.08418 4.02847C0.773872 4.34077 0.55103 4.7291 0.437957 5.15459C0.0197754 6.72504 0.0197754 10 0.0197754 10C0.0197754 10 0.0197754 13.275 0.437957 14.8455C0.55103 15.271 0.773872 15.6593 1.08418 15.9716C1.39449 16.2839 1.78138 16.5092 2.20614 16.625C3.76978 17.0455 10.0198 17.0455 10.0198 17.0455C10.0198 17.0455 16.2698 17.0455 17.8334 16.625C18.2582 16.5092 18.6451 16.2839 18.9554 15.9716C19.2657 15.6593 19.4885 15.271 19.6016 14.8455C20.0198 13.275 20.0198 10 20.0198 10C20.0198 10 20.0198 6.72504 19.6016 5.15459Z" fill="rgba(0,0,0,0.6)"/>
                                <path d="M7.97437 12.9741V7.02637L13.2016 10.0002L7.97437 12.9741Z" fill="white"/>
                            </svg>
                        </a>

                        {/* LinkedIn */}
                        <a href="#" className="w-5 h-5 hover:opacity-70 transition-opacity">
                            <svg viewBox="0 0 20 20" fill="none" className="w-full h-full">
                                <path d="M18.5236 0H1.47639C1.08483 0 0.709301 0.155548 0.432425 0.432425C0.155548 0.709301 0 1.08483 0 1.47639V18.5236C0 18.9152 0.155548 19.2907 0.432425 19.5676C0.709301 19.8445 1.08483 20 1.47639 20H18.5236C18.9152 20 19.2907 19.8445 19.5676 19.5676C19.8445 19.2907 20 18.9152 20 18.5236V1.47639C20 1.08483 19.8445 0.709301 19.5676 0.432425C19.2907 0.155548 18.9152 0 18.5236 0ZM5.96111 17.0375H2.95417V7.48611H5.96111V17.0375ZM4.45556 6.1625C4.11447 6.16058 3.7816 6.05766 3.49895 5.86674C3.21629 5.67582 2.99653 5.40544 2.8674 5.08974C2.73826 4.77404 2.70554 4.42716 2.77336 4.09288C2.84118 3.7586 3.0065 3.4519 3.24846 3.21148C3.49042 2.97107 3.79818 2.80772 4.13289 2.74205C4.4676 2.67638 4.81426 2.71133 5.12913 2.84249C5.44399 2.97365 5.71295 3.19514 5.90205 3.47901C6.09116 3.76288 6.19194 4.09641 6.19167 4.4375C6.19488 4.66586 6.15209 4.89253 6.06584 5.104C5.97959 5.31547 5.85165 5.50742 5.68964 5.66839C5.52763 5.82936 5.33487 5.95607 5.12285 6.04096C4.91083 6.12585 4.68389 6.16718 4.45556 6.1625ZM17.0444 17.0458H14.0389V11.8278C14.0389 10.2889 13.3847 9.81389 12.5403 9.81389C11.6486 9.81389 10.7736 10.4861 10.7736 11.8667V17.0458H7.76667V7.49306H10.6583V8.81667H10.6972C10.9875 8.22917 12.0042 7.225 13.5556 7.225C15.2333 7.225 17.0458 8.22083 17.0458 11.1375L17.0444 17.0458Z" fill="rgba(0,0,0,0.6)"/>
                            </svg>
                        </a>

                        {/* X (Twitter) */}
                        <a href="#" className="w-5 h-5 hover:opacity-70 transition-opacity">
                            <svg viewBox="0 0 20 20" fill="none" className="w-full h-full">
                                <path d="M15.2718 1.58643H18.0831L11.9413 8.606L19.1666 18.1581H13.5093L9.07828 12.3648L4.00821 18.1581H1.19528L7.76445 10.6498L0.833252 1.58643H6.63418L10.6394 6.8817L15.2718 1.58643ZM14.2852 16.4754H15.8429L5.78775 3.1807H4.11614L14.2852 16.4754Z" fill="rgba(0,0,0,0.6)"/>
                            </svg>
                        </a>

                        {/* Facebook */}
                        <a href="#" className="w-5 h-5 hover:opacity-70 transition-opacity">
                            <svg viewBox="0 0 20 20" fill="none" className="w-full h-full">
                                <path d="M20 10C20 4.4772 15.5228 0 10 0C4.4772 0 0 4.4772 0 10C0 14.6896 3.2288 18.6248 7.5844 19.7056V13.056H5.5224V10H7.5844V8.6832C7.5844 5.2796 9.1248 3.702 12.4664 3.702C13.1 3.702 14.1932 3.8264 14.6404 3.9504V6.7204C14.4044 6.6956 13.9944 6.6832 13.4852 6.6832C11.8456 6.6832 11.212 7.3044 11.212 8.9192V10H14.4784L13.9172 13.056H11.212V19.9268C16.1636 19.3288 20.0004 15.1128 20.0004 10H20Z" fill="rgba(0,0,0,0.6)"/>
                                <path d="M13.9168 13.0561L14.478 10.0001H11.2116V8.91935C11.2116 7.30455 11.8452 6.68335 13.4848 6.68335C13.994 6.68335 14.404 6.69575 14.64 6.72055V3.95055C14.1928 3.82615 13.0996 3.70215 12.466 3.70215C9.12437 3.70215 7.58397 5.27975 7.58397 8.68335V10.0001H5.52197V13.0561H7.58397V19.7057C8.35757 19.8977 9.16677 20.0001 9.99957 20.0001C10.4096 20.0001 10.814 19.9749 11.2112 19.9269V13.0561H13.9164H13.9168Z" fill="white"/>
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
