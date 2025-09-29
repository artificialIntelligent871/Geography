import { setAuth } from "@/features/reducers/auth.reducer";
import { useDispatch } from "react-redux";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "@/features/auth/useAuth";

const useLogin = () => {
  const dispatch = useDispatch();
  const { setToken } = useAuth();
  const [countryCode, setCountryCode] = useState("+91");

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<Login>({
    defaultValues: {
      mobile: "",
      otp: "",
    },
  });

  const onSubmit = async () => {
    setToken("12345");
    dispatch(
      setAuth({
        token: "12345",
        isLoading: false,
        isAuthenticated: true,
      })
    );
    // verifyOtp(verifyData, {
    //   onSuccess: (response) => {
    //     if (response.status) {
    //       setToken(response.data.token || "", response.data);
    //       dispatch(
    //         setAuth({
    //           token: "12345",
    //           isLoading: false,
    //           isAuthenticated: true,
    //         }),
    //       );
    //     } else {
    //       throw new Error(response.message || "Invalid OTP");
    //     }
    //   },
    // });
  };
  return {
    register,
    handleFormSubmit: handleSubmit(onSubmit),
    errors,
    setValue,
    countryCode,
    setCountryCode,
  };
};

export default useLogin;
