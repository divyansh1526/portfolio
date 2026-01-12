import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import galaxy from "/assets/galaxy.png";

const Contact = () => {
  const form = useRef();
  const [sending, setSending] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setSending(true);

    emailjs
      .sendForm(
        "service_ftuu58q",
        "template_bmtgd75",
        form.current,
        "27SYeLeMafOWkJMPB"
      )
      .then(
        (result) => {
          console.log("Message Sent ✅", result.text);
          toast.success("Message sent successfully!", {
            position: "bottom-right",
            autoClose: 3000,
            theme: "dark",
            transition: toast.Bounce,
          });
          e.target.reset();
          setSending(false);
        },
        (error) => {
          console.error("Error ❌", error.text);
          toast.error("Failed to send message. Try again!", {
            position: "bottom-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: "dark",
          });
          setSending(false);
        }
      );
  };

  return (
    <section
      id="contact"
      style={{ backgroundImage: `url(${galaxy})` }}
      className="relative w-screen min-h-[40vh] sm:min-h-[40vh] bg-cover bg-center scroll-mt-10 md:scroll-mt-20 lg:scroll-mt-16"
    >
      <h2 className="text-heading c-space mx-auto max-w-7xl text-white">
        Contact Me
      </h2>

      <div className="flex w-full mt-5 relative justify-center items-center min-h-[40vh] sm:min-h-[40vh]">
        <form
          ref={form}
          onSubmit={sendEmail}
          className="relative z-10 w-[80vw] md:w-[60vw] sm:w-[75vw] lg:w-[40vw] rounded-lg min-h-[80vh]"
        >
          <div className="gap-5 flex rounded-lg w-full z-20 text-white px-12 py-5 absolute mt-3 flex-col min-h-[70vh] justify-center bg-[#08090B]">
            <div className="flex flex-col">
              <label className="text-gray-200 lg:text-2xl" htmlFor="name">
                Name
              </label>
              <input
                name="user_name"
                className="mt-2 px-2 py-1 border rounded-md bg-gray-700 border-white"
                type="text"
                id="name"
                required
              />
            </div>

            <div className="flex flex-col">
              <label className="text-gray-200 lg:text-2xl" htmlFor="email">
                Email Address
              </label>
              <input
                name="user_email"
                className="mt-2 px-2 py-1 border rounded-md bg-gray-700 border-white"
                type="email"
                id="email"
                required
              />
            </div>

            <div className="flex flex-col">
              <label className="text-gray-200 lg:text-2xl" htmlFor="number">
                Phone Number
              </label>
              <input
                name="user_number"
                className="mt-2 px-2 py-1 border rounded-md bg-gray-700 border-white"
                type="text"
                id="number"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-gray-200 lg:text-2xl" htmlFor="message">
                Your Message
              </label>
              <textarea
                name="message"
                className="mt-2 p-2 border rounded-md bg-gray-700 border-white resize-none"
                id="message"
                cols="20"
                rows="6"
                placeholder="Type your message here..."
                required
              />
            </div>

            <div className="flex justify-center items-center">
              <button
                type="submit"
                disabled={sending}
                className="cursor-pointer text-xl bg-blue-400 hover:bg-blue-500 rounded-md py-1 px-4 w-auto transition"
              >
                {sending ? (
                  <span className="flex items-center gap-2">
                    <svg
                      className="animate-spin h-5 w-5 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                      ></path>
                    </svg>
                    Sending...
                  </span>
                ) : (
                  "Submit"
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
      <ToastContainer />
    </section>
  );
};

export default Contact;
