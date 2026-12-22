import { useState } from "react";
import Alert from "../components/Alert";
import { Particles } from "../components/Particles";
import emailjs from '@emailjs/browser';
import { useLanguage } from "../context/language";
import { translations } from "../constants/translations";

const Contact = () => {
    const { lang } = useLanguage();
    const t = translations[lang].contact;
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });
    const [isLoading, setIsLoading] = useState(false);
    const [showAlert, setShowAlert] = useState(false);
    const [alertType, setAlertType] = useState("success");
    const [alertMessage, setAlertMessage] = useState("");
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };
    const showAlertMessage = (type, message) => {
        setAlertType(type);
        setAlertMessage(message);
        setShowAlert(true);
        setTimeout(() => {
            setShowAlert(false);
        }, 5000);
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            await emailjs.send(
                "service_h3m9ah2",
                "template_42qnvlq",
                {
                  from_name: formData.name,
                  to_name: "Faried Iskandar",
                  from_email: formData.email,
                  to_email: "fariditb159@gmail.com",
                  message: formData.message,
                },
                "Hi5PONXYjwymNEpam"
            );
            setIsLoading(false);
            setFormData({ name: "", email: "", message: "" });
            showAlertMessage("success", t.successMessage);
        } catch (error) {
            setIsLoading(false);
            console.log(error);
            showAlertMessage("danger", t.errorMessage);
        }
    };
    return (
        <section id="contact" className="relative flex items-center c-space section-spacing">
            <Particles
                className="absolute inset-0 -z-50"
                quantity={100}
                ease={80}
                color={"#ffffff"}
                refresh
            />
            {showAlert && <Alert type={alertType} text={alertMessage} />}
            <div className="flex flex-col items-center justify-center max-w-md p-5 mx-auto border border-white/10 rounded-2xl bg-primary">
                <div className="flex flex-col items-start w-full gap-5 mb-10">
                    <h2 className="text-heading">{t.heading}</h2>
                    <p className="font-normal text-neutral-400">
                        {t.subtitle}
                    </p>
                </div>
                <form className="w-full" onSubmit={handleSubmit}>
                    <div className="mb-5">
                        <label htmlFor="name" className="feild-label">
                            {t.nameLabel}
                        </label>
                        <input
                            id="name"
                            name="name"
                            type="text"
                            className="field-input field-input-focus"
                            placeholder={t.namePlaceholder}
                            autoComplete="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="mb-5">
                        <label htmlFor="email" className="feild-label">
                            {t.emailLabel}
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            className="field-input field-input-focus"
                            placeholder={t.emailPlaceholder}
                            autoComplete="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="mb-5">
                        <label htmlFor="message" className="feild-label">
                            {t.messageLabel}
                        </label>
                        <textarea
                            id="message"
                            name="message"
                            type="text"
                            rows="4"
                            className="field-input field-input-focus"
                            placeholder={t.messagePlaceholder}
                            autoComplete="message"
                            value={formData.message}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full px-1 py-3 text-lg text-center rounded-md cursor-pointer bg-radial from-lavender to-royal hover-animation"
                    >
                        {!isLoading ? t.send : t.sending}
                    </button>
                </form>
            </div>
        </section>
    );
};

export default Contact;
