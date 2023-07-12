import { NavLink } from "react-router-dom";

import Paths from "../../utils/Paths";

const TermsOfService = (): JSX.Element | null => {
    return (
        <section>
            <p>
                Welcome to SportZentric. We want you to know and understand your
                rights and our rights relating to the provision of the Services
                (as defined below). Please review them carefully. <br /> <br />{" "}
                Here are a few highlights:
            </p>

            <ul>
                <li>
                    Your privacy is critically important to us. See how we
                    collect and use your personal information in our{" "}
                    <NavLink to={Paths.PRIVACY_POLICY}>Privacy Policy</NavLink>
                </li>
                <li>
                    You can cancel your subscription or delete your account at
                    any time.
                </li>
                <li>You own your content, but give us a right to use it.</li>
                <li>
                    We expect you to be respectful in terms of monetary value,
                    behaviour, misconduct and we can cancel your account if you
                    act inappropriately.
                </li>
                <li>
                    SportZentric is not liable for your activities and no
                    warranties are made by SportZentric.
                </li>
                <li>We can cancel your account if you act inappropriately.</li>
                <li>We want your feedback, and you allow us to use it.</li>
                <li>
                    There are easy ways to reach us if you have questions or
                    need help.
                </li>
            </ul>

            <h2>Terms of Service </h2>
            <p>
                The SportZentric websites, related mobile applications and
                services (collectively, the “Services”) are made available to
                you by SportZentric, Inc. with its address at house No.47 sector
                23 gurgaon 122017 Haryana, India , subject to these Terms of
                Service (the “Terms”) and in accordance with the SportZentric
                Privacy Policy (the “Privacy Policy”). More information about
                the Services may be found at{" "}
                <a href="https://sportzentric.com" target="_black">
                    https://sportzentric.com
                </a>
                . You agree to comply with these Terms and any supplemental
                terms which SportZentric makes available to you on the Services
                which shall form part of the Terms.
                <br />
                BY ACCESSING, USING OR UPLOADING OR DOWNLOADING ANY INFORMATION
                OR MATERIALS TO OR FROM THE SERVICES, OR BY INDICATING YOUR
                ASSENT TO THESE TERMS BY CREATING AN ACCOUNT, CLICKING “SIGN UP”
                OR ANY SIMILAR MECHANISM, YOU ARE AGREEING TO THE THESE TERMS.
                IF YOU DO NOT AGREE TO THE THESE TERMS, DO NOT ACCESS OR USE THE
                SERVICES.
                <br />
                This agreement was written in English. To the extent a
                translated version of the Terms conflict with the English
                version, the English version controls.
                <br />
                If you access or use the Services on behalf of a company or
                other entity, you represent that you have authority to bind such
                entity and its affiliates to these Terms and that it is fully
                binding on them. In such a case, the term “you” will refer to
                such entity and its affiliates. If you do not have authority,
                you may not access or use the Services. These Terms contain
                disclaimers of warranties and limitations on liability that may
                be applicable to you.
                <br />
                The SportZentric Services cannot be provided and the agreement
                described in these Terms of Service cannot be performed without
                SportZentric processing data about you, and other SportZentric
                athletes, including your location data. Processing of the data
                you share with SportZentric, including location data, is
                essential to the Services which we provide and a necessary part
                of our performance of the agreement we have with you.
                <strong id="notice">
                    Notice Regarding Dispute Resolution: These Terms contain
                    provisions that govern how disputes between you and
                    SportZentric are resolved, including an agreement to
                    arbitrate, with limited exception, require you to submit
                    claims you have against us to binding and final arbitration
                    and limit you to claims against SportZentric on an
                    individual basis, unless you opt-out in accordance with the
                    instructions below.
                </strong>
            </p>
        </section>
    );
};

export default TermsOfService;
