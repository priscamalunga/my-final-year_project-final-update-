// // // // import React from "react";
// // // // import { AUTH_IMAGES } from "./authImages";

// // // // type AuthLayoutProps = {
// // // //   children: React.ReactNode;
// // // //   formTitle: string;
// // // //   formSubtitle?: string;
// // // //   wide?: boolean;
// // // // };

// // // // export const AuthLayout: React.FC<AuthLayoutProps> = ({
// // // //   children,
// // // //   formTitle,
// // // //   formSubtitle,
// // // //   wide = false,
// // // // }) => {
// // // //   return (
// // // //     <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#060d1f] p-4 font-sans sm:p-6">
// // // //       <img
// // // //         src={AUTH_IMAGES.coach}
// // // //         alt=""
// // // //         aria-hidden
// // // //         className="absolute inset-0 h-full w-full object-cover object-center"
// // // //       />

// // // //       <div
// // // //         className="absolute inset-0"
// // // //         style={{
// // // //           background:
// // // //             "linear-gradient(180deg, rgba(6,13,31,0.75) 0%, rgba(8,20,45,0.85) 50%, rgba(6,13,31,0.9) 100%)",
// // // //         }}
// // // //       />

// // // //       <div
// // // //         className={`relative z-10 w-full rounded-3xl border border-white/20 bg-white/10 p-8 shadow-2xl shadow-black/50 backdrop-blur-xl sm:p-10 ${
// // // //           wide ? "max-w-lg" : "max-w-md"
// // // //         }`}
// // // //       >
// // // //         <div className="mb-6 flex flex-col items-center text-center">
// // // //           <img
// // // //             src={AUTH_IMAGES.coach}
// // // //             alt="RITCO"
// // // //             className="mb-3 h-11 w-11 rounded-xl object-cover ring-2 ring-white/25"
// // // //           />
// // // //           <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-300/90">
// // // //             RITCO HRMS
// // // //           </p>
// // // //           <p className="text-[11px] text-white/45">Link people with places</p>
// // // //         </div>

// // // //         <h1 className="text-center text-2xl font-bold capitalize text-white">{formTitle}</h1>
// // // //         {formSubtitle && (
// // // //           <p className="mt-1 text-center text-sm text-white/55">{formSubtitle}</p>
// // // //         )}

// // // //         <div className="mt-8">{children}</div>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default AuthLayout;


// // // import React from "react";

// // // interface AuthLayoutProps {
// // //   children: React.ReactNode;
// // //   wide?: boolean;
// // //   formTitle: string;
// // //   formSubtitle?: string;
// // // }

// // // const AuthLayout: React.FC<AuthLayoutProps> = ({ children, wide, formTitle, formSubtitle }) => {
// // //   return (
// // //     <div className="auth-root">
// // //       <div className={`auth-card ${wide ? "auth-card--wide" : ""}`}>
// // //         {/* Left blue panel */}
// // //         <div className="auth-left">
// // //           {/* Decorative circles */}
// // //           <div className="circle circle--top-right" />
// // //           <div className="circle circle--bottom-left" />
// // //           <div className="circle circle--bottom-right" />

// // //           {/* Content */}
// // //           <div className="auth-left__content">
// // //             <p className="auth-left__label">WELCOME</p>
// // //             <h1 className="auth-left__headline">HR PORTAL</h1>
// // //             <p className="auth-left__body">
// // //               Manage your workforce, track attendance, and streamline HR operations — all in one place.
// // //             </p>
// // //           </div>
// // //         </div>

// // //         {/* Right white panel */}
// // //         <div className="auth-right">
// // //           <h2 className="auth-form__title">{formTitle}</h2>
// // //           {formSubtitle && <p className="auth-form__subtitle">{formSubtitle}</p>}
// // //           <div className="auth-form__body">{children}</div>
// // //         </div>
// // //       </div>

// // //       <style>{`
// // //         @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Poppins:wght@400;500;600;700&display=swap');

// // //         *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

// // //         .auth-root {
// // //           min-height: 100vh;
// // //           display: flex;
// // //           align-items: center;
// // //           justify-content: center;
// // //           background: #1565c0;
// // //           font-family: 'Poppins', sans-serif;
// // //           padding: 24px;
// // //         }

// // //         .auth-card {
// // //           display: flex;
// // //           width: 100%;
// // //           max-width: 860px;
// // //           min-height: 520px;
// // //           border-radius: 20px;
// // //           overflow: hidden;
// // //           box-shadow: 0 24px 64px rgba(0,0,0,0.35);
// // //         }

// // //         .auth-card--wide {
// // //           max-width: 980px;
// // //         }

// // //         /* ── Left panel ── */
// // //         .auth-left {
// // //           position: relative;
// // //           width: 38%;
// // //           background: #1565c0;
// // //           overflow: hidden;
// // //           display: flex;
// // //           align-items: center;
// // //           justify-content: center;
// // //           padding: 40px 32px;
// // //         }

// // //         /* Decorative circles */
// // //         .circle {
// // //           position: absolute;
// // //           border-radius: 50%;
// // //           background: rgba(255,255,255,0.12);
// // //         }
// // //         .circle--top-right {
// // //           width: 220px;
// // //           height: 220px;
// // //           top: -60px;
// // //           right: -60px;
// // //           background: rgba(255,255,255,0.15);
// // //         }
// // //         .circle--bottom-left {
// // //           width: 180px;
// // //           height: 180px;
// // //           bottom: -50px;
// // //           left: -50px;
// // //           background: rgba(255,255,255,0.10);
// // //         }
// // //         .circle--bottom-right {
// // //           width: 120px;
// // //           height: 120px;
// // //           bottom: 40px;
// // //           right: -30px;
// // //           background: rgba(255,255,255,0.08);
// // //         }

// // //         .auth-left__content {
// // //           position: relative;
// // //           z-index: 2;
// // //           color: #fff;
// // //           text-align: left;
// // //         }

// // //         .auth-left__label {
// // //           font-family: 'Nunito', sans-serif;
// // //           font-size: 13px;
// // //           font-weight: 800;
// // //           letter-spacing: 3px;
// // //           color: rgba(255,255,255,0.7);
// // //           margin-bottom: 8px;
// // //           text-transform: uppercase;
// // //         }

// // //         .auth-left__headline {
// // //           font-family: 'Nunito', sans-serif;
// // //           font-size: 32px;
// // //           font-weight: 900;
// // //           color: #fff;
// // //           line-height: 1.1;
// // //           margin-bottom: 16px;
// // //         }

// // //         .auth-left__body {
// // //           font-size: 13px;
// // //           font-weight: 400;
// // //           color: rgba(255,255,255,0.65);
// // //           line-height: 1.6;
// // //         }

// // //         /* ── Right panel ── */
// // //         .auth-right {
// // //           flex: 1;
// // //           background: #ffffff;
// // //           display: flex;
// // //           flex-direction: column;
// // //           justify-content: center;
// // //           padding: 44px 48px;
// // //         }

// // //         .auth-form__title {
// // //           font-family: 'Nunito', sans-serif;
// // //           font-size: 28px;
// // //           font-weight: 800;
// // //           color: #1a1a2e;
// // //           text-transform: capitalize;
// // //           margin-bottom: 4px;
// // //         }

// // //         .auth-form__subtitle {
// // //           font-size: 13px;
// // //           color: #888;
// // //           margin-bottom: 28px;
// // //         }

// // //         .auth-form__body {
// // //           width: 100%;
// // //         }

// // //         @media (max-width: 640px) {
// // //           .auth-left { display: none; }
// // //           .auth-right { padding: 32px 24px; }
// // //         }
// // //       `}</style>
// // //     </div>
// // //   );
// // // };

// // // export default AuthLayout;



// // import React from "react";

// // interface AuthLayoutProps {
// //   children: React.ReactNode;
// //   wide?: boolean;
// //   formTitle: string;
// //   formSubtitle?: string;
// // }

// // const AuthLayout: React.FC<AuthLayoutProps> = ({ children, wide, formTitle, formSubtitle }) => {
// //   return (
// //     <div className="auth-root">
// //       <div className={`auth-card ${wide ? "auth-card--wide" : ""}`}>
// //         {/* Left dark panel */}
// //         <div className="auth-left">
// //           {/* Decorative circles */}
// //           <div className="circle circle--top-right" />
// //           <div className="circle circle--bottom-left" />
// //           <div className="circle circle--bottom-right" />

// //           {/* Content */}
// //           <div className="auth-left__content">
// //             <p className="auth-left__label">HRM SYSTEM</p>
// //             <h1 className="auth-left__headline">WELCOME BACK!</h1>
// //             <p className="auth-left__body">
// //               RITCO Ltd - Link people with places
// //             </p>
// //           </div>
// //         </div>

// //         {/* Right white panel */}
// //         <div className="auth-right">
// //           <h2 className="auth-form__title">{formTitle}</h2>
// //           {formSubtitle && <p className="auth-form__subtitle">{formSubtitle}</p>}
// //           <div className="auth-form__body">{children}</div>
// //         </div>
// //       </div>

// //       <style>{`
// //         @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Poppins:wght@400;500;600;700&display=swap');

// //         *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

// //         .auth-root {
// //           min-height: 100vh;
// //           display: flex;
// //           align-items: center;
// //           justify-content: center;
// //           background: #000000;
// //           font-family: 'Poppins', sans-serif;
// //           padding: 24px;
// //         }

// //         .auth-card {
// //           display: flex;
// //           width: 100%;
// //           max-width: 1000px;
// //           min-height: 600px;
// //           border-radius: 24px;
// //           overflow: hidden;
// //           box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
// //         }

// //         .auth-card--wide {
// //           max-width: 1100px;
// //         }

// //         /* ── Left panel (Dark Blue) ── */
// //         .auth-left {
// //           position: relative;
// //           width: 42%;
// //           background: #0A1929;
// //           overflow: hidden;
// //           display: flex;
// //           align-items: center;
// //           justify-content: center;
// //           padding: 48px 36px;
// //         }

// //         /* Decorative circles */
// //         .circle {
// //           position: absolute;
// //           border-radius: 50%;
// //         }
// //         .circle--top-right {
// //           width: 260px;
// //           height: 260px;
// //           top: -80px;
// //           right: -80px;
// //           background: rgba(25, 118, 210, 0.12);
// //         }
// //         .circle--bottom-left {
// //           width: 200px;
// //           height: 200px;
// //           bottom: -60px;
// //           left: -60px;
// //           background: rgba(25, 118, 210, 0.08);
// //         }
// //         .circle--bottom-right {
// //           width: 140px;
// //           height: 140px;
// //           bottom: 60px;
// //           right: -40px;
// //           background: rgba(25, 118, 210, 0.06);
// //         }

// //         .auth-left__content {
// //           position: relative;
// //           z-index: 2;
// //           color: #fff;
// //           text-align: left;
// //         }

// //         .auth-left__label {
// //           font-family: 'Nunito', sans-serif;
// //           font-size: 13px;
// //           font-weight: 800;
// //           letter-spacing: 3px;
// //           color: rgba(255,255,255,0.6);
// //           margin-bottom: 12px;
// //           text-transform: uppercase;
// //         }

// //         .auth-left__headline {
// //           font-family: 'Nunito', sans-serif;
// //           font-size: 36px;
// //           font-weight: 900;
// //           color: #fff;
// //           line-height: 1.2;
// //           margin-bottom: 16px;
// //         }

// //         .auth-left__body {
// //           font-size: 14px;
// //           font-weight: 400;
// //           color: rgba(255,255,255,0.55);
// //           line-height: 1.5;
// //         }

// //         /* ── Right panel ── */
// //         .auth-right {
// //           flex: 1;
// //           background: #ffffff;
// //           display: flex;
// //           flex-direction: column;
// //           justify-content: center;
// //           padding: 48px 52px;
// //         }

// //         .auth-form__title {
// //           font-family: 'Nunito', sans-serif;
// //           font-size: 28px;
// //           font-weight: 800;
// //           color: #0A1929;
// //           text-transform: capitalize;
// //           margin-bottom: 6px;
// //         }

// //         .auth-form__subtitle {
// //           font-size: 13px;
// //           color: #666;
// //           margin-bottom: 28px;
// //         }

// //         .auth-form__body {
// //           width: 100%;
// //         }

// //         /* Responsive */
// //         @media (max-width: 768px) {
// //           .auth-card {
// //             max-width: 480px;
// //             min-height: auto;
// //           }
// //           .auth-left { display: none; }
// //           .auth-right { padding: 40px 32px; }
// //         }
// //       `}</style>
// //     </div>
// //   );
// // };

// // export default AuthLayout;


// import React from "react";

// interface AuthLayoutProps {
//   children: React.ReactNode;
//   wide?: boolean;
//   formTitle: string;
//   formSubtitle?: string;
// }

// const AuthLayout: React.FC<AuthLayoutProps> = ({ children, wide, formTitle, formSubtitle }) => {
//   return (
//     <div className="auth-root">
//       <div className={`auth-card ${wide ? "auth-card--wide" : ""}`}>
//         {/* Left dark panel */}
//         <div className="auth-left">
//           {/* Background image */}
//           <img
//             src="/assets/profile.jpeg"
//             alt="Salary"
//             className="auth-left__image"
//           />

//           {/* Overlay text on top of image */}
//           {/* <div className="auth-left__overlay">
//             <p className="auth-left__label">HRM SYSTEM</p>
//             <h1 className="auth-left__headline">WELCOME BACK!</h1>
//             <p className="auth-left__body">RITCO Ltd - Link people with places</p>
//           </div> */}
//         </div>

//         {/* Right white panel */}
//         <div className="auth-right">
//           <h2 className="auth-form__title">{formTitle}</h2>
//           {formSubtitle && <p className="auth-form__subtitle">{formSubtitle}</p>}
//           <div className="auth-form__body">{children}</div>
//         </div>
//       </div>

//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Poppins:wght@400;500;600;700&display=swap');

//         *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

//         .auth-root {
//           min-height: 100vh;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           background: #000000;
//           font-family: 'Poppins', sans-serif;
//           padding: 24px;
//         }

//         .auth-card {
//           display: flex;
//           width: 100%;
//           max-width: 1000px;
//           min-height: 650px;
//           border-radius: 24px;
//           overflow: hidden;
//           box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
//           align-items: stretch;
//         }

//         .auth-card--wide {
//           max-width: 1100px;
//         }

//         /* ── Left panel ── */
//         .auth-left {
//           position: relative;
//           width: 50%;
//           background: #0A1929;
//           overflow: hidden;
//           display: flex;
//           align-items: stretch;
//           padding: 0;
//         }

//         /* Background image */
//         .auth-left__image {
//           position: absolute;
//           inset: 0;
//           width: 100%;
//           height: 100%;
//           object-fit: cover;
//           object-position: center;
//           opacity: 0.9;
//           z-index: 1;
//         }

//         /* Text overlay */
//         .auth-left__overlay {
//           position: relative;
//           z-index: 2;
//           color: #fff;
//           text-align: left;
//           padding: 48px 36px;
//           width: 100%;
//           background: linear-gradient(
//             to top,
//             rgba(10, 25, 41, 0.75) 0%,
//             rgba(10, 25, 41, 0.15) 40%,
//             transparent 100%
//           );
//           height: 100%;
//           display: flex;
//           flex-direction: column;
//           justify-content: flex-end;
//         }

//         .auth-left__label {
//           font-family: 'Nunito', sans-serif;
//           font-size: 13px;
//           font-weight: 800;
//           letter-spacing: 3px;
//           color: rgba(255,255,255,0.9);
//           margin-bottom: 12px;
//           text-transform: uppercase;
//         }

//         .auth-left__headline {
//           font-family: 'Nunito', sans-serif;
//           font-size: 36px;
//           font-weight: 900;
//           color: #fff;
//           line-height: 1.2;
//           margin-bottom: 16px;
//           text-shadow: 0 2px 8px rgba(0,0,0,0.5);
//         }

//         .auth-left__body {
//           font-size: 14px;
//           font-weight: 400;
//           color: rgba(255,255,255,0.85);
//           line-height: 1.5;
//           text-shadow: 0 1px 4px rgba(0,0,0,0.4);
//         }

//         /* ── Right panel ── */
//         .auth-right {
//           width: 50%;
//           flex: none;
//           background: #ffffff;
//           display: flex;
//           flex-direction: column;
//           justify-content: center;
//           padding: 48px 52px;
//         }

//         .auth-form__title {
//           font-family: 'Nunito', sans-serif;
//           font-size: 28px;
//           font-weight: 800;
//           color: #0A1929;
//           text-transform: capitalize;
//           margin-bottom: 6px;
//         }

//         .auth-form__subtitle {
//           font-size: 13px;
//           color: #666;
//           margin-bottom: 28px;
//         }

//         .auth-form__body {
//           width: 100%;
//         }

//         /* Responsive */
//         @media (max-width: 768px) {
//           .auth-card {
//             max-width: 480px;
//             min-height: auto;
//           }
//           .auth-left { display: none; }
//           .auth-right {
//             width: 100%;
//             padding: 40px 32px;
//           }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default AuthLayout;


import React from "react";

interface AuthLayoutProps {
  children: React.ReactNode;
  wide?: boolean;
  formTitle: string;
  formSubtitle?: string;
}

const AuthLayout: React.FC<AuthLayoutProps> = ({ children, wide, formTitle, formSubtitle }) => {
  return (
    <div className="auth-root">
      <div className={`auth-card ${wide ? "auth-card--wide" : ""}`}>
        {/* Left dark panel */}
        <div className="auth-left">
          {/* Background image */}
          <img
            src="/assets/profile.jpeg"
            alt="Salary"
            className="auth-left__image"
          />
        </div>

        {/* Right white panel */}
        <div className="auth-right">
          <h2 className="auth-form__title">{formTitle}</h2>
          {formSubtitle && <p className="auth-form__subtitle">{formSubtitle}</p>}
          <div className="auth-form__body">{children}</div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Poppins:wght@400;500;600;700&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .auth-root {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #000000;
          font-family: 'Poppins', sans-serif;
          padding: 24px;
        }

        .auth-card {
          display: flex;
          width: 100%;
          max-width: 1000px;
          min-height: 650px;
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
          align-items: stretch;
        }

        .auth-card--wide {
          max-width: 1100px;
        }

        /* ── Left panel ── */
        .auth-left {
          position: relative;
          width: 50%;
          background: #0A1929;
          overflow: hidden;
          display: flex;
          align-items: stretch;
          padding: 0;
        }

        /* Background image */
        .auth-left__image {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          opacity: 0.9;
          z-index: 1;
        }

        /* ── Right panel ── */
        .auth-right {
          width: 50%;
          flex: none;
          background: #ffffff;
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          padding: 40px 52px 48px 52px;
        }

        .auth-form__title {
          font-family: 'Nunito', sans-serif;
          font-size: 28px;
          font-weight: 800;
          color: #0A1929;
          text-transform: capitalize;
          margin-bottom: 6px;
          margin-top: 20px;
        }

        .auth-form__subtitle {
          font-size: 13px;
          color: #666;
          margin-bottom: 28px;
        }

        .auth-form__body {
          width: 100%;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .auth-card {
            max-width: 480px;
            min-height: auto;
          }
          .auth-left { display: none; }
          .auth-right {
            width: 100%;
            padding: 40px 32px;
          }
        }
      `}</style>
    </div>
  );
};

export default AuthLayout;