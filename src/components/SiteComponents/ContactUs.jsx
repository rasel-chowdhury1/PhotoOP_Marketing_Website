"use client";
import React from "react";
import Container from "../ui/Container";
import { Form, Input } from "antd";
import { motion } from "framer-motion";
import { buttonVariants } from "@/utils/variants";
import { BsFillSendFill } from "react-icons/bs";
import { toast } from "sonner";
import { contactUs } from "@/app/actions/ContactUs";

const ContactUs = () => {
  const [form] = Form.useForm();
  const { TextArea } = Input;
  const onFinish = async (values) => {
    const toastId = toast.loading("Message Sending...");

    try {
      const data = await contactUs({ ...values, role: "user" });
      if (data.success) {
        toast.success("Message Send Successfully", {
          id: toastId,
          duration: 2000,
        });
        form.resetFields(); // Reset the form fields after successful submission
      } else {
        toast.error(data.error, {
          id: toastId,
          duration: 2000,
        });
      }
    } catch (error) {
      toast.error("Something went wrong", {
        id: toastId,
        duration: 2000,
      });
    }
  };
  return (
    <section className="section border-t border-line-color text-base-color">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="section-title mb-5">
              <span className="text-secondary-color">Contact</span> Us
            </h2>
            <p className="body-text max-w-[45ch]">
              If you face any issues while using the Photo Op app or have any
              questions, feel free to contact us.
            </p>
            <a
              href="mailto:contact@photooprps.com"
              className="mt-6 inline-block text-lg font-semibold text-base-color underline decoration-secondary-color decoration-2 underline-offset-8"
            >
              contact@photooprps.com
            </a>
          </div>
          <div className="lg:col-span-7">
            <Form
              form={form}
              layout="vertical"
              requiredMark={false}
              onFinish={onFinish}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 sm:gap-x-5">
              <Form.Item
                name="name"
                label="Name"
                rules={[{ required: true, message: "Name is Required" }]}
              >
                <Input placeholder="Enter your name" />
              </Form.Item>
              <Form.Item
                name="email"
                label="Email"
                rules={[{ required: true, message: "Email is Required" }]}
              >
                <Input placeholder="Enter your email" />
              </Form.Item>
              </div>
              <Form.Item
                name="subject"
                label="Subject"
                rules={[{ required: true, message: "Subject is Required" }]}
              >
                <Input placeholder="Enter your subject" />
              </Form.Item>
              <Form.Item
                name="message"
                label="Message"
                rules={[{ required: true, message: "Message is Required" }]}
              >
                <TextArea placeholder="Enter your message" rows={6} />
              </Form.Item>
              <motion.button
                variants={buttonVariants}
                whileTap="tap"
                className="btn-primary w-full sm:w-auto"
                type="submit"
              >
                <BsFillSendFill aria-hidden="true" /> Send Message
              </motion.button>
            </Form>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ContactUs;
