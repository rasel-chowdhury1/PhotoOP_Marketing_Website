"use client";
import { Form, Input } from "antd";
import Image from "next/image";
import React from "react";
import { AllImages } from "../../../public/assets/AllImages";
import Container from "../ui/Container";
import { FaUserPlus } from "react-icons/fa";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { buttonVariants } from "@/utils/variants";
import { contactUs } from "@/app/actions/ContactUs";

const Register = () => {
  const image = AllImages.RegisterIDCard;
  const { TextArea } = Input;
  const [form] = Form.useForm();
  const navigate = useRouter();
  const onFinish = async (values) => {
    const toastId = toast.loading("Awesome! Waiting for register....");
    try {
      const payload = { ...values, role: "snapper" }; // Add role here
      console.log(payload);
      const data = await contactUs(payload);
      console.log(data);

      if (data.success) {
        toast.success("You Have Registered Successfully", {
          id: toastId,
          duration: 2000,
        });
        form.resetFields();
        navigate.push("/thank-you");
      } else {
        console.log(data.error);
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
    <section className="section text-base-color">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <div className="mx-auto w-full max-w-[560px]">
            <h1 className="section-title mb-4">Register</h1>
            <p className="body-text mb-8">
              Register here if you&apos;re interested in becoming a Snapper.
            </p>
            <Form
              form={form}
              layout="vertical"
              requiredMark={false}
              onFinish={onFinish}
            >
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
                <Input type="email" placeholder="Enter your email" />
              </Form.Item>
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
                <TextArea placeholder="Enter your message" rows={4} />
              </Form.Item>
              <motion.button
                variants={buttonVariants}
                whileTap="tap"
                className="btn-primary w-full"
                type="submit"
              >
                <FaUserPlus aria-hidden="true" /> Register
              </motion.button>
            </Form>
          </div>
          <div className="hidden lg:block">
            <Image
              src={image}
              alt="Illustration of a Snapper ID card"
              sizes="50vw"
              className="mx-auto h-auto w-full max-w-[560px]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Register;
