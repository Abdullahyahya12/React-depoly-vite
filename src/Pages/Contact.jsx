import { FaMapMarkerAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaLinkedinIn } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";

function Contact() {
  return (
    <div className="bg-[#f8f5f2] min-h-screen">

      

    <section className="text-center py-24 border-b border-orange-100 animate-fadeIn">
        
        <button className="text-black font-semibold tracking-widest text-sm border p-2 rounded-xl bg-amber-600 hover:scale-110 transition-all duration-300">
          GET IN TOUCH
        </button>

        <h1 className="text-6xl font-bold mt-5 animate-pulse">
          We'd Love to Hear From You
        </h1>

        <p className="text-gray-500 mt-5 max-w-xl mx-auto leading-8">
          Have a question about a course? Want to enroll?
          Reach out and we'll respond within 24 hours.
        </p>

      </section>

      

      <section className="grid md:grid-cols-2 gap-14 px-10 py-16">

        

        <div>

          <h1 className="flex items-start gap-5 mb-8 hover:translate-x-3 transition-all duration-300">
            Contact Info
          </h1>

          

          <div className="flex items-start gap-5 mb-8">

            <div  className="bg-pink-100 text-pink-500 p-4 rounded-xl animate-bounce">
              <FaMapMarkerAlt />
            </div>

            <div>
              <h2 className="font-bold uppercase text-sm">
                Address
              </h2>

              <p className="text-gray-500">
               Gulberg 3 Lahore, Pakistan
              </p>
            </div>

          </div>

          

          <div className="flex items-start gap-5 mb-8">

            <div className="bg-blue-100 text-blue-500 p-4 rounded-xl animate-bounce">
              <MdEmail />
            </div>

            <div>
              <h2 className="font-bold uppercase text-sm">
                Email
              </h2>

              <p className="text-gray-500">
                abdullahyahya217@gmail.com
              </p>
            </div>

          </div>

        

          <div className="flex items-start gap-5 mb-10">

           <div className="bg-green-100 text-green-500 p-4 rounded-xl animate-bounce">
              <FaPhoneAlt />
            </div>

            <div>
              <h2 className="font-bold uppercase text-sm">
                Phone
              </h2>

              <p className="text-gray-500">
                +92 322 1060997
              </p>
            </div>

          </div>

        

          <h2 className="font-bold uppercase text-sm mb-5">
            Follow Us
          </h2>

          <div className="flex gap-4">

            <div className="border w-10 h-10 rounded-lg flex items-center justify-center cursor-pointer hover:scale-125 hover:-translate-y-1 duration-300">
              <FaXTwitter />
            </div>

            <div className="border w-10 h-10 rounded-lg flex items-center justify-center cursor-pointer hover:scale-125 hover:-translate-y-1 duration-300">
              <FaLinkedinIn />
            </div>

            <div className="border w-10 h-10 rounded-lg flex items-center justify-center cursor-pointer hover:scale-125 hover:-translate-y-1 duration-300">
              <FaYoutube />
            </div>

            <div className="border w-10 h-10 rounded-lg flex items-center justify-center cursor-pointer hover:scale-125 hover:-translate-y-1 duration-300">
              <FaInstagram />
            </div>

          </div>

        </div>

        

        <div className="hover:shadow-xl transition-all duration-500 p-6 rounded-2xl bg-white">

          <form className="space-y-6">

            

            <div className="grid md:grid-cols-2 gap-5">

              <div>
                <label className="block mb-2 font-medium">
                  First Name
                </label>

                <input
                  type="text"
                  placeholder="Enter First Name"
                  className="w-full border rounded-lg px-4 py-3 outline-none focus:border-orange-500 focus:scale-105 transition-all duration-300"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">
                  Last Name
                </label>

                <input
                  type="Enter Last Name"
                  placeholder="Khan"
                 className="w-full border rounded-lg px-4 py-3 outline-none focus:border-orange-500 focus:scale-105 transition-all duration-300"
                />
              </div>

            </div>

            

            <div className="grid md:grid-cols-2 gap-5">

              <div>
                <label className="block mb-2 font-medium">
                  Email
                </label>

                <input
                  type="email"
                  placeholder="Enter Your E-Mail"
                 className="w-full border rounded-lg px-4 py-3 outline-none focus:border-orange-500 focus:scale-105 transition-all duration-300"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">
                  Subject
                </label>

                <select className="w-full border rounded-lg px-4 py-3 outline-none focus:border-orange-500">

                  <option>
                    Course Inquiry
                  </option>

                  <option>
                    Admission
                  </option>

                  <option>
                    Internship
                  </option>

                </select>
              </div>

            </div>

            

            <div>

              <label className="block mb-2 font-medium">
                Message
              </label>

              <textarea
                rows="5"
                placeholder="Tell us how we can help you..."
               className="w-full border rounded-lg px-4 py-3 outline-none focus:border-orange-500 focus:scale-105 transition-all duration-300"
              ></textarea>

            </div>

          

            <button className="bg-orange-500 hover:bg-orange-600 hover:scale-105 hover:shadow-lg duration-300 text-white px-8 py-4 rounded-lg w-full font-semibold">
              Send Message →
            </button>

          </form>

        </div>

      </section>

    

      <footer className="bg-black text-white px-10 py-6 flex flex-col md:flex-row justify-between items-center">

        <h1 className="text-3xl font-bold">
          Edu<span className="text-orange-500">React</span>
        </h1>

        <p className="text-gray-400 text-sm mt-4 md:mt-0">
          © 2026 Corvit Systems. All rights reserved.
        </p>

        <div className="flex gap-6 text-sm mt-4 md:mt-0 text-gray-400">
          <p  className="cursor-pointer hover:text-orange-500 hover:-translate-y-1 transition-all duration-300">Privacy</p>
          <p  className="cursor-pointer hover:text-orange-500 hover:-translate-y-1 transition-all duration-300">Terms</p>
          <p  className="cursor-pointer hover:text-orange-500 hover:-translate-y-1 transition-all duration-300">Contact</p>
        </div>

      </footer>

    </div>
  );
}

export default Contact;