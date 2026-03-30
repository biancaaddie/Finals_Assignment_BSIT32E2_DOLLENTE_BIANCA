import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import Modal from "./Modal";

type ContactValues = {
  sender: string;
  message: string;
};

export default function ContactForm() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submittedData, setSubmittedData] = useState<ContactValues>({
    sender: "",
    message: "",
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>();

  const onSubmit: SubmitHandler<ContactValues> = (data) => {
    setSubmittedData(data);
    setIsModalOpen(true);
    reset();
  };

  return (
    <>
      <section className="card">
        <form className="contact-form" onSubmit={handleSubmit(onSubmit)}>
          <label htmlFor="sender">Sender Name</label>
          <input
            id="sender"
            type="text"
            placeholder="Enter sender name"
            {...register("sender", {
              required: "Sender Name is required",
            })}
          />
          {errors.sender && (
            <p className="error-text">{errors.sender.message}</p>
          )}

          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            rows={5}
            placeholder="Enter your message"
            {...register("message", {
              required: "Message is required",
            })}
          />
          {errors.message && (
            <p className="error-text">{errors.message.message}</p>
          )}

          <button type="submit">Send Message</button>
        </form>
      </section>

      <Modal
        isOpen={isModalOpen}
        sender={submittedData.sender}
        message={submittedData.message}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}