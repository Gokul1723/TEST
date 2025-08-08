import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import PrimaryButton from "../../components/Buttons/PrimaryButton";
import { Button, Form, Input, Modal, Statistic, message } from "antd";
import { useUser } from "../../contexts/UserContext";
import { EyeInvisibleOutlined, EyeTwoTone } from '@ant-design/icons';
import Encryption from "../../utils/Encryption";
import { generateOrgNameFromEmail } from "../../utils/DateFunctions";


const SignUp = () => {
  const navigate = useNavigate();
  const [messageApi, messageLoadDisplay] = message.useMessage();
  const { setUser, setUserAuthenticated } = useUser();
  const { Timer } = Statistic;

  const [otpform] = Form.useForm();
  const [form] = Form.useForm();

  const ApiUrl = import.meta.env.VITE_API_BASE_URL;
  const encryptionKey = import.meta.env.VITE_ENCRYPTION_KEY;

  const [showOtpModal, setShowOtpModal] = useState(false);
  const [resendBtn, setResendBtn] = useState(false);
  const [disableFields, setDisableFields] = useState(false);
  const [confirmOtpLoading, setConfirmOtpLoading] = useState(false);
  const [otp, setOtp] = useState('');
  const [formData, setFormData] = useState({});
  const [deadline, setDeadline] = useState();

  const resendOtpApi = async (payload) => {
    try {
      setDeadline(Date.now() + 5 * 60 * 1000);
      setResendBtn(false);
      const encryptedPayload = { encryptedData: Encryption({ email: payload.email.toLowerCase() }, encryptionKey, 'SignUp/resendOtpApi/api-fetch/auth/resend-otp') };
      const res = await fetch(`${ApiUrl}auth/resend-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(encryptedPayload),
      });
      const result = await res.json();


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
        } else {
          toast.error("Failed to resend OTP. Try again");
        }
      } else {
        toast.error("Failed to resend OTP. Try again");
        return;
      }

    } catch (err) {
      console.error("Resend OTP failed", err);
      toast.error("OTP generation Failed. Try again");
    }
  };

  const handleFormSubmit = async (formValues) => {
    messageApi.open({
      key: 'signupLoading',
      type: 'loading',
      content: 'Signing up...',
      duration: 0,
    });
    setDisableFields(true);

    if (!formValues.email || !formValues.password) {
      toast.error("Provide All Details");
    }
    const payload = {
      name: formValues.fullname,
      email: formValues.email.toLowerCase(),
      password: formValues.password,
      authenticationType: "basicauth",
    };
    setFormData(payload);
    try {
      const encryptedPayload = { encryptedData: Encryption(payload, encryptionKey, 'SignUp/handleFormSubmit/api-fetch/auth/signup') };
      const res = await fetch(`${ApiUrl}auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(encryptedPayload),
      });
      const result = await res.json();
      messageApi.destroy();
      if (res.status === 202 && result.status === 0) {
        toast.success("OTP sent successfully!");
        otpform.resetFields();
        setOtp('');
        setShowOtpModal(true);
        return;
      }
      if (res.status === 400) {
        if (result.status === 1) {
          toast.info("User already exists. Please login");
          navigate("/sign-in");
          return;
        } else if (result.status === 2) {
          toast.info("User already exists. Verify your account");
          navigate("/sign-in");
          return;
        }
        else if (result.status === 14) {
          toast.error("Failed to send verification email.");
          return;
        } else {
          toast.error("Signup failed. Try again");
        }
      }
      else {
        toast.error("Signup failed. Try again");
        console.error(result.message || "Signup failed.");
        setDisableFields(false);
        return;
      }
    } catch (err) {
      console.error("Sign-up Failed. Try again", err);
      toast.error("Sign-up Failed. Try again");
    }
    finally {
      setDisableFields(false);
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
      const encryptedPayload = { encryptedData: Encryption(payload, encryptionKey, 'SignUp/handleOtpSubmit/api-fetch/auth/otpverification') };
      const res = await fetch(`${ApiUrl}auth/otpverification`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(encryptedPayload),
      });
      const result = await res.json();
      if (res.status === 200 && result.status === 0) {
        setShowOtpModal(false);
        setUserAuthenticated(true);
        const localData = {
          name: result.data.user.name,
          email: result.data.user.email,
          authenticationType: result.data.user.authenticationType,
          org: generateOrgNameFromEmail(result.data.user.email),
          isVerified: result.data.user.isVerified
        }
        setUser(localData);
        localStorage.setItem("accessToken", result.data.token);
        localStorage.setItem("basicauth", JSON.stringify(localData));
        toast.success(`Signed up successfully!`);
        setTimeout(() => { navigate("/dashboard"); setDisableFields(false); form.resetFields(); }, 2000);
        return;
      }
      if (res.status === 400) {
        setDisableFields(false);
        if (result.status === 5) {
          toast.info("User already verified. Please login");
          navigate("/sign-in");
          setShowOtpModal(false);
          return;
        }
        else if (result.status === 6) {
          toast.warning("OTP expired. Please request a new one");
          otpform.resetFields();
          setOtp('');
          setShowOtpModal(true);
          return;
        } else if (result.status === 7) {
          toast.error("Invalid OTP");
          otpform.resetFields();
          setOtp('');
          setShowOtpModal(true);
          return;
        } else {
          toast.error("OTP verification failed");
          setShowOtpModal(false);
          return;
        }
      }
      else {
        setConfirmOtpLoading(false);
        setDisableFields(false);
        setShowOtpModal(false);
      }
    } catch (err) {
      toast.error("OTP verification Failed. Try again");
      setDisableFields(false);
      console.error("OTP verification Failed. Try again", err);
      setShowOtpModal(false);
      setConfirmOtpLoading(false);
      return;
    }
    finally {
      setConfirmOtpLoading(false);
    }
  };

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
      <div className="flex h-screen  bg-gray-100 px-9 w-3/6 left-side">
        <div className="flex p-1 w-full h-full justify-center items-center">
          <div className="p-1 flex-col gap-10 ">
            <div className="items-center justify-center flex flex-col">
              <h2 className="text-3xl font-bold py-3 text-[#12344D]">Welcome!</h2>
              <p className="text-black-300 text-sm font-light">
                Join us to unlock a world of possibilities
              </p>
            </div>
            <div className="flex flex-col justify-center items-center py-2 border-gray-500">
              <div className="flex px-8 py-8 justify-between items-center border-gray-500 rounded-md ">
                <div className="w-80">
                  <div className="flex flex-col items-center gap-4 w-full">
                    <Form
                      layout="vertical"
                      onFinish={disableFields ? undefined : handleFormSubmit}
                      requiredMark="optional"
                      form={form}
                      className="w-full px-3 sign-in-form"
                    >
                      <Form.Item
                        label="Full name *"
                        name="fullname"
                        rules={[
                          { required: true, message: "Please enter your full name!" },
                        ]}
                      >
                        <Input className="h-10" placeholder="Enter your full name" disabled={disableFields} />
                      </Form.Item>

                      <Form.Item
                        label="User email *"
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

                      <PrimaryButton
                        onClick={() => { disableFields ? undefined : form.submit() }}
                        className="w-full rounded-md flex items-center justify-center gap-2 shadow-md"
                      >
                        {/* <FaMicrosoft size={20} className="bg-white rounded-full p-1 text-blue-600" /> */}
                        <div className="w-64 gap 2">Create new account</div>
                      </PrimaryButton>
                    </Form>
                  </div>
                  <div className="relative flex items-center my-4">
                    <div className="flex-grow border-t border-gray-300"></div>
                    <span className="mx-2 text-[#12344dd0]">or</span>
                    <div className="flex-grow border-t border-gray-300"></div>
                  </div>

                  {/* <form onSubmit={handleSignup}>
                    <label className="text-gray-700 font-medium">Full name (required)</label>
                    <input
                      type="text"
                      placeholder="Your name"
                      className="w-full border rounded-md p-2 mt-1"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                    />
                    {errors.fullName && <p className="text-red-500 text-sm">{errors.fullName}</p>}
                    <label className="text-gray-700 font-medium mt-3 block">Work email (confirmation required)</label>
                    <input
                      type="email"
                      placeholder="name@example.com"
                      className="w-full border rounded-md p-2 mt-1"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                    {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
                    <button type="submit" className="w-full bg-primary-500 text-white py-2 rounded-md mt-4">
                      Sign up with email
                    </button>
                  </form> */}
                  <p className="text-[#12344dd0] mt-4 text-center">
                    Already have an account? <a href={disableFields ? undefined : "/sign-in"} className="text-[#2e66d0]">Sign in</a>
                  </p>

                  <p className="text-[#12344dd0] text-xs text-center mt-2">
                    By signing up, you agree to our <a href="#" className="text-[#2e66d0]">Terms of Service</a> and <a href="#" className="text-[#2e66d0]">Privacy Policy</a>.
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

export default SignUp;
