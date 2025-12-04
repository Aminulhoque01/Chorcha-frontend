"use client";
import logo from "@/assets/logo/dating-logo.png";
import sniginpic from "@/assets/singnpic.jpg";
import Button from "@/components/ui/Button";
import InputComponent from "@/components/ui/InputComponent";
import { useRegisterMutation } from "@/redux/features/auth/authApi";
import { RegisterFormValues } from "@/types/authTypes";
import { Checkbox, Form } from "antd";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

const Register = () => {
  const router = useRouter();
  const [registerUser, { isLoading }] = useRegisterMutation();

  const onFinish = async (values: RegisterFormValues) => {
    const registrationData = { ...values, role: "user" };

    try {
      const res = await registerUser(registrationData).unwrap();
      console.log(res);

      toast.success(res.message);
      router.push(
        `/verify-email?email=${registrationData.email}&type=register`
      );
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div
      className="flex h-full md:h-screen w-full"
      style={{
        backgroundImage: `url(${sniginpic.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Background Overlay */}
      <div
        className="absolute top-0 left-0 w-full h-full"
        style={{
          backgroundColor: "rgba(0, 0, 255, 0.6)", // Blue background with transparency
        }}
      ></div>

      {/* Left Side */}
      <div className="flex flex-col justify-center items-center w-full md:w-1/2 px-6 md:px-12 lg:px-24 py-16 m-auto z-10 relative">
        <div className="w-full max-w-xl bg-white rounded-lg shadow-lg px-8 py-6">
          <div className="flex justify-center">
            <Image src={logo} alt="logo" width={180} height={80} className="" />
          </div>

          <div className=" mb-8 space-y-2">
            <h2 className="text-3xl font-semibold text-black mt-4">
              Registreer je account
            </h2>
          </div>
          <Form layout="vertical" onFinish={onFinish}>
            <Form.Item
              label="Full Name"
              name="fullName"
              rules={[
                { required: true, message: "Please enter your full name" },
              ]}
            >
              <InputComponent placeholder="Full Name" />
            </Form.Item>

            <Form.Item
              label="Email"
              name="email"
              rules={[{ required: true, message: "Please enter your email" }]}
            >
              <InputComponent placeholder="Email" />
            </Form.Item>

            <Form.Item
              label="Password"
              name="password"
              rules={[
                { required: true, message: "Please enter your password" },
                { min: 6, message: "Password must be at least 6 characters" },
              ]}
            >
              <InputComponent placeholder="Password" isPassword />
            </Form.Item>

            <Form.Item>
              <Checkbox className="text-black">
                Ik accepteer
                <span className="text-blue-500">Algemene voorwaarden</span>
              </Checkbox>
            </Form.Item>

            <Button type="submit" loading={isLoading} className="w-full">
              Registreren
            </Button>
          </Form>
          <p className="text-center text-sm text-black mt-6">
            Heb je al een account?
            <Link href="/login" className="text-primary hover:underline">
              Inloggen
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
