import { SignUpOtpSection } from "./style";
import { SectionWrapper } from "../../../Style/style";
import resendOtpArrow from "../../../Assets/resendOtpArrow.svg";

function SignUpOtp() {
    return (
        <SectionWrapper>
            <SignUpOtpSection>
                <div>
                    <h2>OTP Verification</h2>
                    <p>Enter the OTP you received to</p>
                    <p>+91 98251 XXXXX</p>
                    <input type="text" />
                    <a href="#">
                        RESEND OTP IN 01:16{" "}
                        <img src={resendOtpArrow} alt="resend" />
                    </a>
                </div>
            </SignUpOtpSection>
        </SectionWrapper>
    );
}

export default SignUpOtp;
