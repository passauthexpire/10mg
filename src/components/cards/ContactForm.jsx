import { useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios"; 
import { toast, ToastContainer } from "react-toastify"; 
import 'react-toastify/dist/ReactToastify.css'; 
import { useTranslation } from "react-i18next";


const ContactForm = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [loading, setLoading] = useState(false); 
  const { t } = useTranslation();  

  // Form submit handler using react-hook-form
  const onSubmit = async (data) => {
    const api = "https://api.10mg.ai/10mg/send-enquiry"

    setLoading(true);
    try {
      // Post request using axios
      const response = await axios.post(api, {
        name: data.name,
        email: data.email,
        pharmacy: data.pharmacy,
        message: data.message,
      });

      

      // Handle response
      if (response?.status) {
        console.log(response.data);
        // const message = response?.data?.message
        const message = t("contact.toast.success");
        toast.success(message);
        reset();
      } else {
        // toast.error(response?.data?.message || "Submission failed.");
        const msg = t("contact.toast.error");
        toast.error(msg);
      }
    } catch (error) {
      // toast.error("Error: Unable to submit the form.");
      const msg = t("contact.toast.error");
      toast.error(msg);
      console.error("Error submitting form:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full flex flex-col justify-center items-center">
       <div className="z-[99999999999] w-[1/2]">
       <ToastContainer position="top-center" autoClose={20000} style={{width: "360px"}} />
       </div>

      <form
        className="flex flex-col space-y-6 lg-space-y-2 w-full max-w-[530px]"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-black">{t("contact.labels.name")}</label>
          <input
            id="name"
            className={`mt-1 h-[40px] px-4 text-black border rounded-[6px] w-full ${
              errors.name ? "border-rose-500 " : "border-gray-300"
            }`}
            placeholder= {t("contact.placeholders.name")}
            {...register("name", { required: t("contact.errors.name") })}
          />
          {errors.name && <p className="text-rose-500  border-rose-500  text-sm">{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-black">{t("contact.labels.email")}</label>
          <input
            id="email"
            className={`mt-1 h-[40px] px-4 text-black border rounded-[6px] w-full ${
              errors.email ? "border-rose-500 " : "border-gray-300"
            }`}
            placeholder= {t("contact.placeholders.email")}
            {...register("email", {
              required: t("contact.errors.email"),
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: t("contact.errors.emailPattern"),
              },
            })}
          />
          {errors.email && <p className="text-rose-500 border-rose-500  text-sm">{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="pharmacy" className="block text-sm font-medium text-black">{t("contact.labels.pharmacy")}</label>
          <input
            id="pharmacy"
            className={`mt-1 h-[40px] px-4 text-black border rounded-[6px] w-full ${
              errors.pharmacy ? "border-rose-500 " : "border-gray-300"
            }`}
            placeholder={t("contact.placeholders.pharmacy")}
            {...register("pharmacy", { required: t("contact.errors.pharmacy") })}
          />
          {errors.pharmacy && <p className="text-rose-500 border-rose-500  text-sm">{errors.pharmacy.message}</p>}
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-black">{t("contact.labels.message")}</label>
          <textarea
            id="message"
            className={`mt-1 px-4 py-2 text-black border rounded-[6px] w-full min-h-[150px] max-h-[400px] lg:max-h-[250px] ${
              errors.message ? "border-rose-500 " : "border-gray-300"
            }`}
            placeholder={t("contact.placeholders.message")}
            {...register("message", { required: t("contact.errors.message") })}
          />
          {errors.message && <p className="text-rose-500 border-rose-500  text-sm">{errors.message.message}</p>}
        </div>

        <button
          type="submit"
          className={`bg-black text-white text-base bg-opacity-50 hover:bg-opacity-30 font-medium py-2 rounded-[20px] ${
            loading ? "opacity-50 cursor-not-allowed" : ""
          }`}
          disabled={loading} 
        >
          {loading ? t("contact.loading") : t("contact.submit")}
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
