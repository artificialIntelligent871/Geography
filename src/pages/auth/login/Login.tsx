import React from "react";
import useLogin from "./useLogin";
import logoImg from "@/assets/logo1.jpg";
import background from "@/assets/bg.png";
import FormInputField from "@/components/shared/Form/FormInput/FormInputField";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { useForm } from "react-hook-form";
const Login: React.FC = () => {
  const { register, handleFormSubmit, errors, countryCode, setCountryCode } =
    useLogin();

  const methods = useForm();

  return (
    <Form {...methods}>
      <form
        className="w-full h-screen flex items-center justify-center overflow-hidden bg-black"
        onSubmit={handleFormSubmit}
      >
        <div className="flex items-center justify-center bg-white shadow-lg">
          <div className="w-full max-w-xl px-8 py-10">
            <div className="flex justify-center py-4 mb-6">
              <img src={logoImg} alt="logo" className="w-[95%]" />
            </div>
            <div className="space-y-6">
              <FormInputField
                id="mobile"
                label="Mobile Number"
                {...register("mobile", {
                  required: "Please enter your mobile number",
                })}
                error={errors.mobile}
                placeholder="Enter mobile number"
                options={[{ value: "+91", label: "+91" }]}
                selectedCodeValue={countryCode || "+91"}
                onCountryCodeChange={setCountryCode}
                className="text-lg"
              />
              <Button type="submit" className="w-full text-base py-6 mt-2">
                {" "}
                Login
              </Button>
            </div>
          </div>
        </div>
      </form>
    </Form>
  );
};

export default React.memo(Login);
