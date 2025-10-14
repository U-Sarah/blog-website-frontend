// import { IoPhonePortraitOutline } from "react-icons/io5";
// import { MdOutlineMarkEmailUnread } from "react-icons/md";
// import { HiOutlineBuildingOffice } from "react-icons/hi2";
// import { useState } from "react";
// import bg1 from "@/assets/bg1.jpg"
// const Contact = () => {
//   const contactForm = [
//     {
//       icon: <IoPhonePortraitOutline className="w-6 h-6 mt-1" />,
//       text: "+234 810 964 1033",
//     },
//     {
//       icon: <MdOutlineMarkEmailUnread className="w-6 h-6 mt-1" />,
//       text: "blogspace@gmail.com",
//     },
//     {
//       icon: <HiOutlineBuildingOffice className="w-6 h-6 mt-1" />,
//       text: "45, Oguniran Lekki, Lagos State.",
//     },
//   ];
//   const inputDetails = [
//     {
//       placeholder: "YOUR NAME",
//       id: "name",
//       name: "name",
//     },
//     {
//       placeholder: "YOUR EMAIL",
//       id: "email",
//       name: "email",
//     },
//     {
//       placeholder: "PHONE NUMBER",
//       id: "phone",
//       name: "phone"
//     },
//   ];

//   const [isSubmitting, setISSubmitting] = useState(false);
//   const [submitted, setISSubmitted] = useState(false);

//   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     setISSubmitting(true);

//     try {
//       const formData = new FormData(e.currentTarget);
//       // const data = Object.fromEntries(formData.entries());
//       const response = await fetch("https://formspree.io/f/xovknbaa", {
//         method: "POST",
//         body: formData,
//         headers: {
//           Accept: "application/json",
//           // "Content-Type": "application/json",
//         },
//         // body: JSON.stringify(data),
//       });

//       if (response.ok) {
//         setISSubmitted(true);
//         e.currentTarget.reset();
//       } else {
//         const errorData = await response.text();
//         console.error("Response status:", response.status);
//         console.error("Response data:", errorData);
//         throw new Error(`Failed to submit form: ${response.status}`);
//       }
//     } catch (error) {
//       console.error("Error submitting form:", error);
//     }
//     setISSubmitting(false);
//   };
//   return (
//     <section className="min-h-screen overflow-x-hidden">
//       <div className="min-h-screen w-full relative  bg-no-repeat bg-cover bg-center" style={{backgroundImage: `url(${bg1})`}}>
//         <div className="absolute inset-0 bg-black/50 hover:bg-black/70 transition-all"></div>
//         <div className="max-w-6xl mx-auto absolute inset-0 flex flex-col justify-center items-center text-center">
//           <div className="">
//             <h1 className="text-white font-bold lg:text-6xl text-3xl mb-6" data-aos="fade-up">
//               GET IN TOUCH
//             </h1>
//             <div className="flex flex-col justify-center text-center items-center mb-6" data-aos="flip-right">
//               {contactForm.map((item, index) => (
//                 <p
//                   className="flex gap-1 text-white tracking-wider text-sm  sm:text-lg text-center "
//                   key={index}
//                 >
//                   {item.icon}: <span className=""> {item.text} </span>
//                 </p>
//               ))}
//             </div>
//           </div>
//           {/* form */}
//           <div className="flex flex-col w-full max-w-4xl  gap-5 ">
            
//             <form onSubmit={handleSubmit} className="contents">
//               {submitted ? (
//                 <div className="bg-white rounded-md px-5 py-3 mx-4">
//                   <h1 className="text-2xl font-bold">Your Response has been Recorded!!! </h1>
//                 <p className="text-md font-semibold mt-3">Thanks for submitting! We'll get back to you!</p>
//                 </div>
//               ) : (
//                 <>
//                 {/* side by side layout */}
//                 <div className="flex flex-col lg:flex-row gap-5 ">
//                   {/* input column */}
//                   <div className="flex flex-col  gap-3 flex-1" >
//                     {inputDetails.map((item, index) => (
//                       <input
//                         key={index}
//                         id={item.id}
//                         name={item.name}
//                         placeholder={item.placeholder}
//                         required
//                         className="text-gray bg-white  mt-3 lg:w-[500px] w-[430px]  h-[60px] rounded-md p-4"
//                         data-aos="zoom-in-down"
//                       />
//                     ))}
//                   </div>
//                   {/* textarea */}
//                   <div className="flex-1">
//                     <textarea
//                       placeholder="YOUR MESSAGE"
//                       id="text"
//                       name="message"
//                       required
//                       className="w-[450px] rounded-md bg-white h-[225px] mt-3 p-4"
//                       data-aos="zoom-out-down"
//                     />
//                   </div>
//                     </div>
//                   <div>
//                     <button
//                       type="submit"
//                       className="bg-purple-600 hover:bg-purple-800 cursor-pointer text-white px-5 py-3 w-[150px] rounded-md mt-5 "
//                       disabled={isSubmitting}
//                       data-aos="fade-up"
//                       >
//                       {isSubmitting ? "Submitting" : "Submit"}
//                     </button>
//                   </div>
//                 </>
//               )}
//             </form>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Contact;

import { IoPhonePortraitOutline } from "react-icons/io5";
import { MdOutlineMarkEmailUnread } from "react-icons/md";
import { HiOutlineBuildingOffice } from "react-icons/hi2";
import { useState } from "react";
import bg1 from "@/assets/bg1.jpg";

const Contact = () => {
  const contactForm = [
    {
      icon: <IoPhonePortraitOutline className="w-6 h-6 mt-1" />,
      text: "+234 810 964 1033",
    },
    {
      icon: <MdOutlineMarkEmailUnread className="w-6 h-6 mt-1" />,
      text: "blogspace@gmail.com",
    },
    {
      icon: <HiOutlineBuildingOffice className="w-6 h-6 mt-1" />,
      text: "45, Oguniran Lekki, Lagos State.",
    },
  ];

  const inputDetails = [
    {
      placeholder: "YOUR NAME",
      id: "name",
      name: "name",
    },
    {
      placeholder: "YOUR EMAIL",
      id: "email",
      name: "email",
    },
    {
      placeholder: "PHONE NUMBER",
      id: "phone",
      name: "phone",
    },
  ];

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const formData = new FormData(e.currentTarget);
      const response = await fetch("https://formspree.io/f/xovknbaa", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setIsSubmitted(true);
        e.currentTarget.reset();
      } else {
        const errorData = await response.text();
        console.error("Response status:", response.status);
        console.error("Response data:", errorData);
        throw new Error(`Failed to submit form: ${response.status}`);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    }
    setIsSubmitting(false);
  };

  return (
    <section className="min-h-screen overflow-x-hidden">
      <div
        className="min-h-screen w-full relative bg-no-repeat bg-cover bg-center"
        style={{ backgroundImage: `url(${bg1})` }}
      >
        <div className="absolute inset-0 bg-black/50 hover:bg-black/70 transition-all"></div>
        
        <div className="max-w-6xl mx-auto absolute inset-0 flex flex-col justify-center items-center text-center px-4">
          <div>
            <h1
              className="text-white font-bold lg:text-6xl text-4xl mb-6"
              data-aos="fade-up"
            >
              GET IN TOUCH
            </h1>
            <div
              className="flex flex-col justify-center text-center items-center mb-6"
              data-aos="flip-right"
            >
              {contactForm.map((item, index) => (
                <p
                  className="flex gap-2 sm:gap-3 text-white tracking-wider text-md font-semibold sm:text-lg text-center"
                  key={index}
                >
                  {item.icon}: <span>{item.text}</span>
                </p>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="w-full max-w-4xl ">
            <form onSubmit={handleSubmit} className="contents">
              {submitted ? (
                <div className="bg-white rounded-md px-5 py-8 mx-4">
                  <h1 className="text-2xl font-bold">
                    Your Response has been Recorded!!!
                  </h1>
                  <p className="text-md font-semibold mt-3">
                    Thanks for submitting! We'll get back to you!
                  </p>
                </div>
              ) : (
                <>
                  {/* Side by side layout */}
                  <div className="flex flex-col lg:flex-row   flex-wrap gap-5 w-full px-2 sm:px-4">
                    {/* Input column */}
                    <div className="flex flex-col sm:flex-row flex-wrap gap-3 flex-1">
                      {inputDetails.map((item, index) => (
                        <input
                          key={index}
                          id={item.id}
                          name={item.name}
                          placeholder={item.placeholder}
                          required
                          className="text-gray-700 bg-white w-full min-h-[50px] md:h-[60px] rounded-md p-3 md:p-4"
                          data-aos="zoom-in-down"
                        />
                      ))}
                    </div>

                    {/* Textarea */}
                    <div className="flex-1">
                      <textarea
                        placeholder="YOUR MESSAGE"
                        id="text"
                        name="message"
                        required
                        className="w-full rounded-md bg-white min-h-[150px] md:h-[225px] p-3 md:p-4"
                        data-aos="zoom-out-down"
                      />
                    </div>
                  </div>

                  <div className="mt-5">
                    <button
                      type="submit"
                      className="bg-purple-600 hover:bg-purple-800 cursor-pointer text-white px-5 py-3  w-full sm:w-auto rounded-md disabled:bg-gray-400"
                      disabled={isSubmitting}
                      data-aos="fade-up"
                    >
                      {isSubmitting ? "Submitting..." : "Submit"}
                    </button>
                  </div>
                </>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;