import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useGoogleLogin } from "@react-oauth/google";
import { useMsal } from "@azure/msal-react";
import { toast } from "react-toastify";
import { FcGoogle } from "react-icons/fc";
import { FaMicrosoft } from "react-icons/fa";
import PrimaryButton from "../../components/Buttons/PrimaryButton";
import { Button, Form, Input, Modal, Statistic, message } from "antd";
import { useUser } from "../../contexts/UserContext";
import { EyeInvisibleOutlined, EyeTwoTone } from '@ant-design/icons';
import { CheckCircleOutlined } from "@ant-design/icons";
import Encryption from "../../utils/Encryption";
import { intercept } from "../../middleware/interceptor";
import { generateOrgNameFromEmail } from "../../utils/DateFunctions";
import Google from '../../assets/Img/google.png';
import Microsoft from '../../assets/Img/microsoft.png';

const SignIn = () => {
  const navigate = useNavigate();
  const { instance } = useMsal();
  const ApiUrl = import.meta.env.VITE_API_BASE_URL
  const encryptionKey = import.meta.env.VITE_ENCRYPTION_KEY;


  const [form] = Form.useForm();
  const [otpform] = Form.useForm();
  const [forgotPasswordform] = Form.useForm();
  const [messageApi, messageLoadDisplay] = message.useMessage();
  const { setUser, setUserAuthenticated } = useUser();
  const { Timer } = Statistic;

  const [showOtpModal, setShowOtpModal] = useState(false);
  const [resendBtn, setResendBtn] = useState(false);
  const [disableFields, setDisableFields] = useState(false);
  const [successmessage, setSuccessmessage] = useState(false);
  const [confirmOtpLoading, setConfirmOtpLoading] = useState(false);
  const [otp, setOtp] = useState("");
  const [formData, setFormData] = useState({});
  const [deadline, setDeadline] = useState();
  const [forgotPasswordModalVisible, setForgotPasswordModalVisible] = useState(false);

  const resendOtpApi = async (payload, statusCode) => {
    try {
      const encryptedPayload = { encryptedData: Encryption({ email: payload.email.toLowerCase() }, encryptionKey, 'SignIn/resendOtpApi/api-fetch/auth/resend-otp') };
      setDeadline(Date.now() + 5 * 60 * 1000);
      const res = await fetch(`${ApiUrl}auth/resend-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(encryptedPayload),
      });
      const result = await res.json();


      if (statusCode === 0) {
        if (res.status === 200 && result.status === 0) {
          toast.success("OTP resent successfully");
          return;
        } else if (res.status === 400) {
          if (result.status === 13) {
            toast.info("User already verified. Please login");
            navigate("/sign-in");
            return;
          } else if (result.status === 14) {
            toast.error("Failed to send verification email");
            return;
          }
        } else {
          toast.error("Failed to resend OTP. Try again");
          return;
        }
      }

    } catch (err) {
      console.error("Resend OTP failed", err);
      toast.error("OTP generation Failed. Try again");
    }
  };

  const loginSSOUser = async (payload, type) => {
    try {
      messageApi.open({
        key: 'signupLoading',
        type: 'loading',
        content: 'Signing in...',
        duration: 0,
      });
      const encryptedPayload = { encryptedData: Encryption(payload, encryptionKey, 'SignIn/loginSSOUser/api-fetch/auth/login') };
      setDisableFields(true);
      const res = await fetch(`${ApiUrl}auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(encryptedPayload),
      });
      const result = await res.json();
      messageApi.destroy();
      if (res.status === 200 && result.status === 0) {
        setUserAuthenticated(true);
        const localData = {
          name: payload.name,
          email: payload.email.toLowerCase(),
          authenticationType: type,
          org: generateOrgNameFromEmail(payload.email.toLowerCase()),
          isVerified: result?.data?.user?.isVerified || true
        }
        localStorage.setItem("accessToken", result.data.token);
        localStorage.setItem(type, JSON.stringify(localData));
        setUser(localData);
        toast.success(`Signed in successfully!`);
        setTimeout(() => { navigate("/dashboard"); setDisableFields(false); }, 2000);
      } else if (res.status === 400) {
        setDisableFields(false);
        switch (result.status) {
          case 8:
            toast.error("User not found. Please sign up");
            navigate("/sign-up");
            break;
          case 9:
            toast.error(`Invalid login type`);
            break;
          case 10:
            toast.info("Email not verified. Enter the OTP sent to your email");
            resendOtpApi(payload, 1);
            setShowOtpModal(true);
            break;
          case 11:
            toast.error("Incorrect password");
            break;
          default:
            toast.error("Login failed. Try again");
        }
      } else {
        setDisableFields(false);
        toast.error("Login failed. Try again");
      }
    } catch (err) {
      setDisableFields(false);
      console.error(`${type} Sign-in Error`, err);
      toast.error("Sign-in Failed. Try again");
      return;
    }
    finally {
      messageApi.destroy();
    }
  };

  const handleMicrosoftLogin = async () => {
    try {
      const loginResponse = await instance.loginPopup({
        scopes: ["user.read"],
      });
      const userToken = loginResponse.accessToken;
      const userInfoResponse = await fetch("https://graph.microsoft.com/v1.0/me", {
        headers: { Authorization: `Bearer ${userToken}` },
      });
      const userInfo = await userInfoResponse.json();

      const payload = {
        name: userInfo.givenName,
        email: userInfo.mail.toLowerCase(),
        password: loginResponse?.account?.localAccountId,
        authenticationType: "microsoftsso",
      }
      await loginSSOUser(payload, "microsoftsso");
      console.log("All mocrosoft details", userInfo);
      console.log("Microsoft Sign-in Success:", loginResponse);
      console.log("Microsoft Sign-in Success:", loginResponse.scopes);
    } catch (error) {
      console.error("Microsoft Sign-in Failed", error);
      toast.error("Microsoft Sign-in Failed. Try again.");
    }
  };

  const googleLogin = useGoogleLogin({
    onSuccess: async (credentialResponse) => {
      try {
        const userToken = credentialResponse.access_token;
        const userInfoResponse = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
          headers: { Authorization: `Bearer ${userToken}` },
        });

        const userInfo = await userInfoResponse.json();
        if (userInfo.email_verified) {
          const payload = {
            name: userInfo.name,
            email: userInfo.email.toLowerCase(),
            password: userInfo.sub,
            authenticationType: "googlesso",
          };
          console.log("payloadpayload", payload)
          await loginSSOUser(payload, "googlesso");
        } else {
          console.error("Google Sign-in Failed. Email not verified.");
        }
      } catch (err) {
        console.log("error", err);
      }
    },
    onError: () => {
      toast.error("Google Sign-in Failed. Try again.");
      setUser({});
    }
  });

  const handleFormSubmit = async (formValues) => {
    messageApi.open({
      key: 'signupLoading',
      type: 'loading',
      content: 'Signing in...',
      duration: 0,
    });

    setDisableFields(true);
    const { email, password } = formValues;

    const payload = {
      email: email.toLowerCase(),
      password,
      authenticationType: "basicauth",
    };

    setFormData(payload);

    try {
      const encryptedPayload = { encryptedData: Encryption(payload, encryptionKey, 'SignIn/handleFormSubmit/api-fetch/auth/login') };
      const res = await fetch(`${ApiUrl}auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(encryptedPayload),
      });
      const result = await res.json();
      messageApi.destroy();
      if (res.status === 200 && result.status === 0) {
        setUserAuthenticated(true);
        const localData = {
          name: result.data.user.name,
          email: result.data.user.email,
          authenticationType: result.data.user.authenticationType,
          org: generateOrgNameFromEmail(result.data.user.email),
          isVerified: result.data.user.isVerified
        }
        localStorage.setItem("accessToken", result.data.token);
        localStorage.setItem("basicauth", JSON.stringify(localData));
        setUser(localData);
        toast.success(`Signed in successfully!`);
        setTimeout(() => { navigate("/dashboard"); setDisableFields(false); }, 2000);
      } else if (res.status === 400) {
        setDisableFields(false);
        switch (result.status) {
          case 8:
            toast.error("User not found. Please sign up");
            navigate("/sign-up");
            break;
          case 9:
            toast.error(`Invalid login type`);
            break;
          case 10:
            toast.info("Email not verified. Enter the OTP sent to your email");
            resendOtpApi(payload, 1);
            setShowOtpModal(true);
            break;
          case 11:
            toast.error("Incorrect password");
            break;
          default:
            toast.error("Login failed. Try again");
        }
      } else {
        setDisableFields(false);
        toast.error("Login failed. Try again");
      }
    } catch (err) {
      setDisableFields(false);
      console.error("Login Error", err);
      toast.error("Login failed. Try again");
    } finally {
      messageApi.destroy();
    }
  };

  const handleOtpSubmit = async () => {
    try {
      setConfirmOtpLoading(true);
      setDisableFields(true);
      const payload = {
        email: formData.email.toLowerCase(),
        verificationCode: otp,
      };

      const encryptedPayload = { encryptedData: Encryption(payload, encryptionKey, 'SignIn/handleOtpSubmit/api-fetch/auth/otpverification') };
      const res = await fetch(`${ApiUrl}auth/otpverification`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(encryptedPayload),
      });
      const result = await res.json();

      if (res.status === 200 && result.status === 0) {
        setUserAuthenticated(true);
        setShowOtpModal(false);
        const localData = {
          name: result.data.user.name,
          email: result.data.user.email,
          authenticationType: result.data.user.authenticationType,
          org: generateOrgNameFromEmail(result.data.user.email),
          isVerified: result.data.user.isVerified
        }
        localStorage.setItem("accessToken", result.data.token);
        localStorage.setItem("basicauth", JSON.stringify(localData));
        setUser(localData);
        toast.success(`Signed in successfully!`);
        setTimeout(() => { navigate("/dashboard"); setDisableFields(false); form.resetFields(); }, 2000);
      } else {
        setDisableFields(false);
        toast.error("OTP verification failed. Try again");
      }
    } catch (err) {
      setDisableFields(false);
      console.error("OTP verification error", err);
      toast.error("OTP verification Failed. Try again");
    }
    finally {
      setConfirmOtpLoading(false);
    }
  };

  const onForgotPassword = async () => {
    try {
      setConfirmOtpLoading(true);
      setDisableFields(true);
      const encryptedPayload = Encryption({ email: forgotPasswordform.getFieldValue('email') }, encryptionKey, 'SignIn/onForgotPassword/api-post/auth/forgot-password');
      const response = await intercept.post('/auth/forgot-password', { encryptedPayload: encryptedPayload });

      if (response.status === 200) {
        toast.success("Email sent succesfully");
        setSuccessmessage(true);
      } else {
        toast.error("Forgot password failed");
      }
    } catch (err) {
      console.error(err.response?.data?.error || "Error sending reset link");
      if (err.response.status === 400) {
        toast.error("Email is required");
      } else if (err.response.status === 404 || err.response.data.error === "User not found") {
        toast.error("User not found");
        navigate("/sign-up");
      } else if (err.response.status === 404 || err.response.data.error === "Invalid login type, use SSO login") {
        toast.error("Invalid login type, use SSO login");
      } else {
        toast.error("Forgot password failed");
      }
    } finally {
      setConfirmOtpLoading(false);
      setTimeout(() => { setSuccessmessage(false); setForgotPasswordModalVisible(false); setDisableFields(false); forgotPasswordform.resetFields(); }, 2000)
    }
  }

  useEffect(() => {
    if (showOtpModal) {
      setDeadline(Date.now() + 5 * 60 * 1000);
    }
  }, [showOtpModal])

  return (
    <>
      {messageLoadDisplay}
      <Modal
        className="otp-modal"
        title={<div style={{ textAlign: 'center' }}>Enter OTP</div>}
        open={showOtpModal}
        maskClosable={false}
        keyboard={false}
        confirmLoading={confirmOtpLoading}
        closable={!disableFields}
        onCancel={() => {
          if (disableFields) {
            return;
          }
          setShowOtpModal(false);
          otpform.resetFields();
          setOtp('');
        }}
        onOk={() => {
          if (!disableFields) {
            const otpValue = otpform.getFieldValue('otp');
            const isValidOtp = otpValue && /^\d{4,}$/.test(otpValue);
            otpform.submit();
            if (isValidOtp) {
              handleOtpSubmit();
            }
          }
          return;
        }}
        okText={confirmOtpLoading ? "Verifying..." : "Verify OTP"}
        cancelText="Cancel"
        centered
        width={350}
        footer={(_, { OkBtn, CancelBtn }) => (
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12 }}>
            <CancelBtn className='otp-cancel-btn' />
            <OkBtn className='otp-ok-btn' />
          </div>
        )}
      >
        <Form form={otpform}>
          <Form.Item
            name="otp"
            rules={[
              { required: true, message: "Please enter the OTP" },
              {
                pattern: /^\d+$/,
                message: "Only numbers are allowed",
              },
            ]}
          >
            <Input.OTP
              className="otp-input-box"
              value={otp}
              disabled={disableFields}
              onChange={(value) => setOtp(value)}
              length={4}
              inputType="numeric"
              size="large"
              style={{
                display: 'flex',
                justifyContent: 'center',
                gap: 10,
                width: '100%',
              }}
            />
          </Form.Item>
        </Form>

        <div style={{ textAlign: 'center', fontSize: 14, display: 'flex', justifyContent: 'center', alignItems: 'end' }}>
          <Button id='resend-otp-button' className='resend-otp-button' color="default" variant="link" disabled={!resendBtn || disableFields} onClick={() => { resendOtpApi(formData, 0); setResendBtn(false) }}>Resend OTP</Button>
          {!resendBtn && (<Timer type="countdown" value={deadline} onFinish={() => setResendBtn(true)} format="mm:ss" />)}
        </div>
      </Modal>

      {/**Forgot password modal */}
      <Modal
        className="otp-modal"
        title={<div style={{ textAlign: 'center' }}>Forgot Password</div>}
        open={forgotPasswordModalVisible}
        maskClosable={false}
        keyboard={false}
        closable={!disableFields}
        confirmLoading={confirmOtpLoading}
        onCancel={() => {
          if (!disableFields) {
            forgotPasswordform.resetFields();
            setForgotPasswordModalVisible(false);
          }
        }}
        onOk={() => {
          if (!disableFields) {
            forgotPasswordform.submit();
          }
        }}
        okText={successmessage ? 'Email Sent' : confirmOtpLoading ? "Sending..." : "Send Reset Link"}
        centered
        width={350}
        footer={(_, { OkBtn }) => !successmessage && (
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12 }}>
            <OkBtn className='otp-ok-btn' />
          </div>
        )}
      >
        {successmessage && (
          <div style={{
            display: "flex",
            alignItems: "center",
            backgroundColor: "#f0fff4",
            padding: "10px 10px",
            borderRadius: "8px",
            color: "#2f855a",
            fontSize: "14px",
            fontWeight: "500",
            gap: "10px",
            marginBottom: "6px"
          }}>
            <CheckCircleOutlined style={{ fontSize: "20px", color: "#38a169" }} />
            Email sent successfully!
          </div>
        )}

        <Form form={forgotPasswordform} onFinish={disableFields ? undefined : onForgotPassword}>
          <Form.Item
            name="email"
            rules={[
              {
                required: true,
                type: "email",
                message: "Please enter a valid email address!",
              },
            ]}
          >
            <Input className="h-10" placeholder="Enter your email" disabled={disableFields} />
          </Form.Item>
        </Form>
      </Modal>

      <div className="flex h-screen  bg-gray-100 px-9 w-3/6 right-side">
        <div className="flex p-1 w-full h-full justify-center items-center">
          <div className="p-1 flex-col gap-10 ">
            <div className="items-center justify-center flex flex-col">
              <h2 className="text-3xl font-bold py-3 text-[#12344D]">Welcome Back!</h2>
              <p className="text-black-300 text-sm font-light text-[#12344D]">
                Sign in to unlock a world of possibilities
              </p>
            </div>
            <div className="flex flex-col justify-center items-center py-2 border-gray-500">
              <div className="flex px-8 py-8 justify-between items-center  rounded-md ">
                <div className="w-80">
                  <div className="flex flex-col items-center gap-4 w-full">
                    <PrimaryButton
                      onClick={disableFields ? undefined : googleLogin}
                      className="w-full rounded-md flex items-center justify-center gap-2 shadow-md"
                    >
                      {/* <FcGoogle size={20} className="bg-white rounded-full p-1" /> */}
                      <span className="bg-[#fff] w-[20px] h-[20px] flex items-center justify-center rounded-[50%] "><img src={Google} className="w-[0.8rem]" /></span>

                      <div className="w-64 gap-2">Sign in with Google</div>
                    </PrimaryButton>

                    <PrimaryButton
                      onClick={disableFields ? undefined : handleMicrosoftLogin}
                      className="w-full rounded-md flex items-center justify-center gap-2 shadow-md"
                    >
                      {/* <FaMicrosoft size={20} className="bg-white rounded-full p-1 text-blue-600" /> */}
                      <span className="bg-[#fff] w-[20px] h-[20px] flex items-center justify-center rounded-[50%] "><img src={Microsoft} className="w-[0.7rem]" /></span>
                      <div className="w-64 gap-2">Sign in with Microsoft</div>
                    </PrimaryButton>

                    <Form
                      layout="vertical"
                      onFinish={disableFields ? undefined : handleFormSubmit}
                      requiredMark="optional"
                      form={form}
                      className="w-full px-3 sign-in-form"
                    >
                      <Form.Item
                        label="User Email *"
                        name="email"
                        rules={[
                          {
                            required: true,
                            type: "email",
                            message: "Please enter a valid email address!",
                          },
                        ]}
                      >
                        <Input className="h-10" placeholder="Enter your work email" disabled={disableFields} autoComplete="off" />
                      </Form.Item>

                      <Form.Item
                        label="Password *"
                        name="password"
                        rules={[
                          { required: true, message: "Please enter your password" },
                        ]}
                      >
                        <Input.Password className="h-10" placeholder="Enter your password" iconRender={visible => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)} disabled={disableFields} />
                      </Form.Item>
                      <div className="text-right mb-4 -mt-4">
                        <button
                          type="button"
                          className="text-[12px] text-[#4397d3] hover:text-[#3476a5] cursor-pointer font-[500]"
                          onClick={() => { setForgotPasswordModalVisible(true); localStorage.clear(); }}
                        >
                          Forgot Password?
                        </button>
                      </div>

                      <PrimaryButton
                        onClick={() => { disableFields ? undefined : form.submit() }}
                        className="w-full rounded-md flex items-center justify-center gap-2 shadow-md"
                      >
                        {/* <FaMicrosoft size={20} className="bg-white rounded-full p-1 text-blue-600" /> */}
                        <div className="w-64 gap 2">Sign in with Email</div>
                      </PrimaryButton>
                    </Form>
                  </div>

                  <div className="relative flex items-center my-4">
                    <div className="flex-grow border-t border-gray-300"></div>
                    <span className="mx-2 text-[#12344dd0]">or</span>
                    <div className="flex-grow border-t border-gray-300"></div>
                  </div>

                  {/* <form onSubmit={handleSignIn}>
                    <label className="text-gray-700 font-medium block py-2">Work email</label>
                    <input
                      type="email"
                      placeholder="name@example.com"
                      className="w-full border rounded-md p-2 mt-1"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                    <label className="text-gray-700 font-medium block py-2">Password</label>
                    <input
                      type="password"
                      placeholder="**********"
                      className="w-full border rounded-md p-2 mt-1"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                    {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
                    {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
                    <button type="submit" className="w-full bg-primary-500 text-white py-2 rounded-md mt-4">
                      Sign in with email
                    </button>
                  </form> */}
                  <p className="text-[#12344dd0] mt-4 text-center">
                    Don't have an account? <a href={disableFields ? undefined : "/sign-up"} className="text-[#2e66d0]">Sign up</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SignIn;
