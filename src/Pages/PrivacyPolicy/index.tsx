import { useState } from "react";
import { PrivacyPolicySection } from "./style";

function PrivacyPolicy() {
    const [styleElement, setStyleElement] = useState<string>("privacy-policy");

    return (
        <>
            <PrivacyPolicySection>
                <div id="side-navbar">
                    <h1
                        onClick={() => setStyleElement("privacy-policy")}
                        className={
                            styleElement === "privacy-policy"
                                ? "active-link"
                                : ""
                        }
                    >
                        Privacy Policy
                    </h1>
                    <ul>
                        <li>
                            <h3
                                onClick={() => setStyleElement("information")}
                                className={
                                    styleElement === "information"
                                        ? "active-link"
                                        : ""
                                }
                            >
                                1. Information SportZentric collects
                            </h3>
                        </li>
                        <li>
                            <h3
                                onClick={() =>
                                    setStyleElement(
                                        "sportZentric-uses-information"
                                    )
                                }
                                className={
                                    styleElement ===
                                    "sportZentric-uses-information"
                                        ? "active-link"
                                        : ""
                                }
                            >
                                2. How SportZentric Uses Information
                            </h3>
                        </li>
                        <li>
                            <h3
                                onClick={() =>
                                    setStyleElement("how-information-is-shared")
                                }
                                className={
                                    styleElement === "how-information-is-shared"
                                        ? "active-link"
                                        : ""
                                }
                            >
                                3. How Information is shared
                            </h3>
                        </li>
                        <li>
                            <h3
                                onClick={() => setStyleElement("managing")}
                                className={
                                    styleElement === "managing"
                                        ? "active-link"
                                        : ""
                                }
                            >
                                4. Managing Your Settings
                            </h3>
                        </li>
                        <li>
                            <h3
                                onClick={() => setStyleElement("rights")}
                                className={
                                    styleElement === "rights"
                                        ? "active-link"
                                        : ""
                                }
                            >
                                5. Your Rights and our Legal Bases
                            </h3>
                        </li>
                    </ul>
                </div>
                <div id="content-container">
                    <div id="scroll-window">
                        {styleElement === "privacy-policy" ? (
                            <section>
                                <h2>Introduction</h2>
                                <p>
                                    Our privacy policy (the “Privacy Policy”)
                                    explains the information we collect, how we
                                    use and share it, how to manage your privacy
                                    controls and your rights in connection with
                                    our websites and the related mobile
                                    applications and services (collectively, the
                                    “Services”). Please also read our Terms of
                                    Service which sets out the terms governing
                                    the Services.
                                    <br />
                                    SportZentric is headquartered in the house
                                    no 47 sector 23 Gurgaon 122017 Haryana,
                                    India and our Services are provided to you
                                    by SportZentric, Pvt. Ltd. . If you are a
                                    resident of the India SportZentric, are the
                                    controller of your personal data for the
                                    purposes of SPZ data protection law.
                                    <br />
                                    This policy was written in English. To the
                                    extent a translated version conflicts with
                                    the English version, the English version
                                    controls. Unless indicated otherwise, this
                                    Privacy Policy does not apply to third-party
                                    products or services or the practices of
                                    companies that we do not own or control,
                                    including other companies you might interact
                                    with on or through the Services.
                                    <br />
                                    Questions or comments about this Privacy
                                    Policy may be submitted by mail to the
                                    address below or via Info@sportzentric.com.
                                    <br />
                                    <span>
                                        <span>
                                            SportZentric Copyright Agent
                                        </span>
                                        <br />
                                        House no 47, <br />
                                        Sector 23, <br />
                                        Gurgaon, <br />
                                        122017, <br />
                                        Haryana, India. <br />
                                    </span>
                                </p>
                            </section>
                        ) : styleElement === "information" ? (
                            <section>
                                <h2>Information SportZentric Collects </h2>
                                <p>
                                    SportZentric collects information about you,
                                    including information that directly or
                                    indirectly identifies you, if you or your
                                    other members choose to share it with
                                    SportZentric. We receive information in a
                                    few different ways, including when you
                                    track, complete or upload activities using
                                    the Services. SportZentric also collects
                                    information about how you use the Services.
                                    There are also several opportunities for you
                                    to share information about yourself, your
                                    friends, and your activities with
                                    SportZentric. For example:
                                </p>

                                <h4>
                                    Account, Profile, Activity, and Use
                                    Information
                                </h4>
                                <p>
                                    We collect basic account information such as
                                    your name, email address, date of birth,
                                    gender, Height, weight, username and
                                    password that helps secure and provide you
                                    with access to our Services.
                                    <br />
                                    Profile, activity and use information is
                                    collected about you when you choose to
                                    upload a picture, activity (including date,
                                    time and geo-location information as well as
                                    your speed and pace and perceived exertion)
                                    or post, join a challenge, add your
                                    equipment usage, view others' activities, or
                                    otherwise use the Services.
                                    <br />
                                    We use your contact information so we can
                                    respond to your support requests and
                                    comments.
                                </p>

                                <h4>Location Information </h4>
                                <p>
                                    We collect and process location information
                                    when you sign up for and use the Services.
                                    We do not track your device location while
                                    you are not using SportZentric, but in order
                                    to provide SportZentric's core Services, it
                                    is necessary for us to track your device
                                    location while you use SportZentric. If you
                                    would like to stop the device location
                                    tracking, you may do so at any time by
                                    adjusting your device settings.
                                </p>

                                <h4>Content You Share </h4>
                                <p>
                                    We gather information from the photos,
                                    posts, comments, kudos, ratings, reviews,
                                    and other content you share on the Services,
                                    including when you participate in partner
                                    events or create segments or routes.
                                </p>

                                <h4>Contacts Information </h4>
                                <p>
                                    You can choose to add your contacts'
                                    information by connecting your contacts from
                                    your mobile device or social networking
                                    accounts to SportZentric. If you choose to
                                    share your contacts with SportZentric,
                                    SportZentric will, in accordance with your
                                    instructions, access and store your
                                    contacts' information in order to identify
                                    connections and help you connect with them.
                                    Learn more about how we collect information
                                    about your contacts, how we use that
                                    information, and the controls available to
                                    you.
                                </p>

                                <h4>Connected Devices and Apps </h4>
                                <p>
                                    SportZentric collects information from
                                    devices and apps you connect to
                                    SportZentric. For example, you may connect
                                    your Garmin watch or Flywheel account to
                                    SportZentric and information from these
                                    devices and apps will be passed along to
                                    SportZentric.
                                </p>

                                <h4>Health Information </h4>
                                <p>
                                    SportZentric may collect or infer health
                                    information. Certain health information may
                                    be inferred from sources such as heart rate
                                    or other measurements, including power,
                                    cadence, and weight or other indicators.
                                    Before you can upload health information to
                                    SportZentric, you must give your explicit
                                    consent to the processing of that health
                                    information by SportZentric. You can
                                    withdraw your consent to SportZentric
                                    processing your health information at any
                                    time.
                                </p>

                                <h4>Payment Information </h4>
                                <p>
                                    When you make a payment on SportZentric, you
                                    may provide payment information such as your
                                    payment card or other payment details. We
                                    use Payment Card Industry compliant
                                    third-party payment services and we do not
                                    store your credit card information.
                                </p>

                                <h4>Third-Party Accounts </h4>
                                <p>
                                    SportZentric allows you to sign up and log
                                    in to the Services using accounts you create
                                    with third-party products and services, such
                                    as Facebook, Google, or Apple (collectively,
                                    “Third-Party Accounts”). If you access the
                                    Services with Third-Party Accounts we will
                                    collect information that you have agreed to
                                    make available such as your name, email
                                    address, profile information and
                                    preferences. This information is collected
                                    by the Third-Party Account provider and is
                                    provided to SportZentric under their privacy
                                    policies. You can generally control the
                                    information that we receive from these
                                    sources using the privacy controls in your
                                    Third-Party Account.
                                </p>

                                <h4>Technical Information and Log Files </h4>
                                <p>
                                    We collect information from your browser,
                                    computer, or mobile device, which provides
                                    us with technical information when you
                                    access or use the Services. This technical
                                    information includes device and network
                                    information, cookies, log files and
                                    analytics information. Learn more about how
                                    we use cookies and manage your preferences
                                    by visiting our Cookies Policy.
                                    <br />
                                    The Services use log files. The information
                                    stored in those files includes IP addresses,
                                    browser type, internet service provider
                                    (ISP), referring/exit pages, platform type,
                                    date/time stamp, and the number of clicks.
                                    This information is used to analyze trends,
                                    administer, protect and secure the Services,
                                    track member movement in the aggregate, and
                                    gather broad demographic information for
                                    aggregate use. IP addresses may be linked to
                                    session IDs, athlete IDs and device
                                    identifiers.
                                </p>

                                <h4>Other Information </h4>
                                <p>
                                    We may collect information from you through
                                    third parties, such as when we collect your
                                    feedback through surveys.
                                    <br />
                                    We may also collect information about you
                                    from other members such as when they give
                                    you kudos or comment on your activities.
                                </p>
                            </section>
                        ) : styleElement === "sportZentric-uses-information" ? (
                            <section>
                                <h2>How SportZentric Uses Information </h2>
                                <p>
                                    SportZentric uses the information we collect
                                    and receive as described below.
                                </p>

                                <h4>To provide the Services </h4>
                                <p>
                                    We use the information we collect and
                                    receive to provide the Services, including
                                    providing you with the ability to:
                                    <br />
                                    We use the information we collect and
                                    receive to provide the Services, including
                                    providing you with the ability to:
                                </p>
                                <ul>
                                    <li>
                                        <strong>
                                            Record your activities and analyze
                                            your performance:
                                        </strong>{" "}
                                        For example, to compare your past
                                        efforts, analyze your training, and
                                        (with your consent) use your heart rate
                                        information to provide you with
                                        interesting and useful performance
                                        analysis.
                                    </li>
                                    <li>
                                        <strong>
                                            Interact with other athletes:
                                        </strong>{" "}
                                        For example, to compete in segments,
                                        participate in clubs, challenges, or
                                        events, follow other athletes, and use
                                        features that help athletes interact
                                        with one another, such as group
                                        activities.
                                    </li>
                                    <li>
                                        <strong>Manage your training:</strong>{" "}
                                        For example, to set goals and use your
                                        training dashboard.
                                    </li>
                                    <li>
                                        <strong>
                                            Explore new places to go:
                                        </strong>{" "}
                                        For example, to discover routes or
                                        segments where you can run or ride.
                                    </li>
                                    <li>
                                        <strong>
                                            To visualize your activities:
                                        </strong>{" "}
                                        In new ways. For example, by creating
                                        personal heatmaps or using your training
                                        log.
                                    </li>
                                </ul>
                                <p>
                                    Subject to your privacy controls, your
                                    information, including parts of your
                                    profile, username, photos, members you
                                    follow and who follow you, clubs you belong
                                    to, your activities, the devices you use,
                                    and kudos and comments you give and receive
                                    will be shared on SportZentric so that you
                                    may be able to participate in the Services,
                                    for example, to show your place on a
                                    leaderboard. Certain information (e.g., your
                                    name, and some profile information) is also
                                    available to non-members on the web. Your
                                    precise location information, such as where
                                    you run or ride, may also be shared on
                                    SportZentric or with non-members, in
                                    accordance with your privacy controls.
                                </p>

                                <h4>To customize your experience </h4>
                                <p>
                                    We use the information we collect about you,
                                    your followers, and your activities to
                                    customize your experience. For example, we
                                    may suggest segments, routes, challenges, or
                                    clubs that may interest you, athletes that
                                    you may want to follow, or new features that
                                    you may want to try. If we know that you
                                    like to run, we may tell you about new
                                    running activities or show you sponsored
                                    content related to running. If we see that
                                    you run in a certain area, we may suggest a
                                    race in that area.
                                </p>

                                <h4>To protect you and the Services </h4>
                                <p>
                                    We use the information we collect to protect
                                    members, enforce our Terms of Service and
                                    Community Standards, and promote safety. For
                                    example, we find and remove content that
                                    violates our terms, such as hate speech or
                                    spam, as well as suspends or terminate
                                    accounts that share such content.
                                </p>

                                <h4>To improve our Services </h4>
                                <p>
                                    We also use the information we collect to
                                    analyze, develop and improve the Services.
                                    To do this, SportZentric may use third-party
                                    analytics providers to gain insights into
                                    how our Services are used and to help us
                                    improve the Services.
                                </p>

                                <h4>To communicate with you </h4>
                                <p>
                                    We use the information we collect to provide
                                    support in response to your requests and
                                    comments.
                                    <br />
                                    We may also use the information we collect
                                    to market and promote the Services,
                                    activities and events on SportZentric, and
                                    other commercial products or services. This
                                    includes marketing and push communications,
                                    where you have not opted out of receiving
                                    such messages and notifications.
                                </p>

                                <h4>To process your subscription </h4>
                                <p>
                                    We use the information we collect to process
                                    your subscription.
                                </p>

                                <h4>Aggregate Information </h4>
                                <p>
                                    <strong>
                                        We do not sell your personal
                                        information.
                                    </strong>{" "}
                                    SportZentric may aggregate the information
                                    you and others make available in connection
                                    with the Services and post it publicly or
                                    share it with third parties. Examples of the
                                    type of information we may aggregate include
                                    information about equipment, usage,
                                    demographics, routes and performance.
                                    SportZentric may{" "}
                                    <strong>
                                        use, sell, license, and share
                                    </strong>{" "}
                                    this <strong>aggregated information</strong>{" "}
                                    with third parties for research, business or
                                    other purposes such as to improve walking,
                                    running or riding in cities via SportZentric
                                    Metro or to help our partners understand
                                    more about athletes, including the people
                                    who use their products and services.
                                    SportZentric also uses aggregated data to
                                    generate our Global Heatmap. Please visit
                                    your privacy controls if you object to
                                    SportZentric using your information for
                                    these purposes.
                                </p>
                            </section>
                        ) : styleElement === "how-information-is-shared" ? (
                            <section>
                                <h2>How Information is Shared </h2>
                                <p>
                                    In addition to sharing aggregated data about
                                    our members as described above, we also
                                    share personal information in accordance
                                    with your preferences, as needed to run our
                                    business and provide the Services, and where
                                    required for legal purposes, as set forth
                                    below.
                                </p>

                                <h4>Service Providers </h4>
                                <p>
                                    We may share your information with third
                                    parties who provide services to SportZentric
                                    such as supporting, improving, promoting and
                                    securing the Services, processing payments,
                                    or fulfilling orders. These service
                                    providers only have access to the
                                    information necessary to perform these
                                    limited functions on our behalf and are
                                    required to protect and secure your
                                    information. We may also engage service
                                    providers to collect information about your
                                    use of the Services over time on our behalf,
                                    so that we or they may promote SportZentric
                                    or display information that may be relevant
                                    to your interests on the Services or other
                                    websites or services.
                                </p>

                                <h4>Publicly Available Information </h4>
                                <p>
                                    When you join the SportZentric community,
                                    your profile and your activities are set to
                                    be viewable by everyone by default. Your
                                    name and other profile information are
                                    viewable by other SportZentric members and
                                    the public and, subject to your privacy
                                    controls, additional information and content
                                    you share may also be viewable. For example,
                                    your photos and routes may be accessed by
                                    other SportZentric members and non-members
                                    or viewable on publicly accessible
                                    SportZentric pages or in search engine
                                    results. We provide a variety of tools to
                                    control the sharing of your information and
                                    encourage our members to adjust their
                                    controls to align with their desired
                                    experience.
                                </p>

                                <h4>Sharing Information and Activities </h4>
                                <p>
                                    As a social network, we share your
                                    information with other SportZentric members
                                    and the public in accordance with your
                                    privacy controls. You can change the
                                    visibility of the activities you upload to
                                    SportZentric. Also, you can tell us about
                                    important locations, such as your home or
                                    work address, by enabling a Privacy Zone in
                                    your settings. We will make private any
                                    portion of your activity that starts or ends
                                    in your Privacy Zone. You can choose to
                                    invite your contacts to view your location
                                    and activities using SportZentric Beacon.
                                    You can also share your activities with your
                                    contacts via text, email, or on social media
                                    applications like Facebook, Instagram, and
                                    Twitter. If you link your SportZentric
                                    account to other social networks and share
                                    your activities, they will be viewable on
                                    such third-party platforms, including your
                                    location information. You should use caution
                                    when sharing information via third parties
                                    and you should carefully review the privacy
                                    practices of such third parties.
                                </p>

                                <h4>
                                    Third-Party Business via API or Other
                                    Integrations
                                </h4>
                                <p>
                                    We enable you to share your information and
                                    content with third-party apps, plugins, or
                                    websites that integrate with the Services,
                                    as well as with third parties who work with
                                    SportZentric to offer an integrated feature,
                                    such as a challenge sponsor or tracking
                                    watch. You can choose to share your profile
                                    data and activity data (including private
                                    activities). Information collected by these
                                    third parties is subject to their terms and
                                    policies. SportZentric is not responsible
                                    for the terms or policies of third parties.
                                </p>

                                <h4>
                                    Affiliates and Acquirers of our Business or
                                    Assets
                                </h4>
                                <p>
                                    We may share your information with
                                    affiliates under common control with us, who
                                    are required to comply with the terms of
                                    this Privacy Policy with regard to your
                                    information. If SportZentric becomes
                                    involved in a business combination,
                                    securities offering, bankruptcy,
                                    reorganization, dissolution or other similar
                                    transaction, we may share or transfer your
                                    information in connection with such
                                    transaction.
                                </p>

                                <h4>Legal Requirements </h4>
                                <p>
                                    We may preserve and share your information
                                    with third parties, including law
                                    enforcement, public or governmental
                                    agencies, or private litigants, within or
                                    outside your country of residence, if we
                                    determine that such disclosure is allowed by
                                    the law or reasonably necessary to comply
                                    with the law, including to respond to court
                                    orders, warrants, subpoenas, or other legal
                                    or regulatory processes. We may also retain,
                                    preserve or disclose your information if we
                                    determine that this is reasonably necessary
                                    or appropriate to prevent any person from
                                    death or serious bodily injury, to address
                                    issues of national security or other issues
                                    of public importance, to prevent or detect
                                    violations of our Terms of Service or fraud
                                    or abuse of SportZentric or its members, or
                                    to protect our operations or our property or
                                    other legal rights, including by disclosure
                                    to our legal counsel and other consultants
                                    and third parties in connection with actual
                                    or potential litigation.
                                </p>

                                <h4>How We Protect Information </h4>
                                <p>
                                    We take several measures to safeguard the
                                    collection, transmission and storage of the
                                    data we collect. We employ reasonable
                                    protections for your information that are
                                    appropriate to its sensitivity. The Services
                                    use industry-standard Secure Sockets Layer
                                    (SSL) technology to allow for the encryption
                                    of personal information and credit card
                                    numbers. SportZentric engages providers that
                                    are industry leaders in online security,
                                    including Services verification, to
                                    strengthen the security of our Services. The
                                    Services are registered with site
                                    identification authorities so that your
                                    browser can confirm SportZentric's identity
                                    before any personal information is sent. In
                                    addition, SportZentric's secure servers
                                    protect this information using advanced
                                    firewall technology.
                                </p>
                            </section>
                        ) : styleElement === "managing" ? (
                            <section>
                                <h2>Managing Your Settings </h2>

                                <h4>Privacy Controls </h4>
                                <p>
                                    SportZentric offers several features and
                                    settings to help you manage your privacy and
                                    share your activities. Most privacy controls
                                    are located on your privacy controls page,
                                    but some are specific to individual
                                    activities, athletes, or routes.
                                    SportZentric provides you with the option to
                                    make your activities private. Click here to
                                    manage your privacy controls.
                                </p>

                                <h4>
                                    Adjust Notification and Email Preferences
                                </h4>
                                <p>
                                    SportZentric offers various ways to manage
                                    the notifications you receive. You can
                                    choose to stop receiving certain emails and
                                    notifications by indicating your preference
                                    here. You may also unsubscribe by following
                                    the instructions contained at the bottom of
                                    marketing or promotional emails. Any
                                    administrative or service-related emails (to
                                    confirm a purchase, or an update to this
                                    Privacy Policy or our Terms of Service,
                                    etc.) generally do not offer an option to
                                    unsubscribe as they are necessary to provide
                                    the Services you requested.
                                </p>

                                <h4>Updating Account Information </h4>
                                <p>
                                    You may correct, amend or update your
                                    profile or account information at any time
                                    by adjusting that information in your
                                    account settings. If you need further
                                    assistance correcting inaccurate
                                    information, please contact SportZentric at
                                    Info@sportZentric.com.
                                </p>

                                <h4>
                                    Deleting Information and Accounts and
                                    Downloading Your Data
                                </h4>
                                <p>
                                    You can delete your account or download your
                                    data using our self-service tools.{" "}
                                    <a href="#" target="_blank">
                                        Click here
                                    </a>{" "}
                                    to download your data, including your
                                    activity files. To request that your account
                                    is deleted,
                                    <a href="#" target="_blank">
                                        Click here
                                    </a>
                                    .
                                    <br />
                                    After you make a deletion request, we
                                    permanently and irreversibly delete your
                                    personal data from our systems, including
                                    backups. Once deleted, your data, including
                                    your account, activities and place on
                                    leaderboards cannot be reinstated. Following
                                    the deletion of your account, it may take up
                                    to 90 days to delete your personal
                                    information and system logs from our
                                    systems. Additionally, we may retain
                                    information where deletion requests are made
                                    to comply with the law and take other
                                    actions permitted by law.
                                    <br />
                                    Note that content you have shared with
                                    others, such as photos, or that others have
                                    copied may also remain visible after you
                                    have deleted your account or deleted
                                    specific information from your own profile.
                                    Your public profile may be displayed in
                                    search engine results until the search
                                    engine refreshes its cache.
                                    <br />
                                    SportZentric also provides you the option to
                                    remove individual activities you have posted
                                    without deleting your account. Once removed,
                                    the activities may remain on SportZentric's
                                    systems until you delete your account.
                                </p>
                            </section>
                        ) : styleElement === "rights" ? (
                            <section>
                                <h2>Your Rights and Our Legal Bases </h2>
                                <p>
                                    We provide the same suite of privacy tools
                                    and controls to all of our members
                                    worldwide. Particular rights may be
                                    available to you if you reside in certain
                                    locations, such as the SEZ Learn more about
                                    your rights and how to exercise them.
                                </p>

                                <h4>Our Legal Bases </h4>
                                <p>
                                    SportZentric relies on a number of legal
                                    bases to collect, use, share, and otherwise
                                    process the information we have about you
                                    for the purposes described in this Privacy
                                    Policy, including:
                                </p>
                                <ul>
                                    <li>
                                        as necessary to provide the Services and
                                        fulfil our obligations pursuant to the
                                        Terms of Service. For example, we cannot
                                        provide the Services unless we collect
                                        and use your location information;
                                    </li>
                                    <li>
                                        where you have consented to the
                                        processing;
                                    </li>
                                    <li>
                                        where necessary to comply with a legal
                                        obligation, a court order, or to
                                        exercise and defend legal claims;
                                    </li>
                                    <li>
                                        to protect your vital interests, or
                                        those of others, such as in the case of
                                        emergencies; and
                                    </li>
                                    <li>
                                        where necessary for the purposes of
                                        SportZentric's or a third party's
                                        legitimate interests, such as our
                                        interests in protecting our members, our
                                        partners' interests in collaborating
                                        with our members, and our commercial
                                        interests in ensuring the sustainability
                                        of the Services.
                                    </li>
                                </ul>

                                <h4>Transfers</h4>
                                <p>
                                    The Services are operated from India. If you
                                    are located outside of India and choose to
                                    use the Services or provide information to
                                    us, you acknowledge and understand that your
                                    information will be transferred, processed
                                    and stored in India, as it is necessary to
                                    provide the Services and perform the Terms
                                    of Service. Indian privacy laws may not be
                                    as protective as those in your jurisdiction.
                                </p>

                                <h4>Retention of Information </h4>
                                <p>
                                    We retain information as long as it is
                                    necessary to provide the Services to you and
                                    others, subject to any legal obligations to
                                    further retain such information. Information
                                    associated with your account will generally
                                    be kept until it is no longer necessary to
                                    provide the Services or until your account
                                    is deleted. In addition, you can delete some
                                    items of information (e.g., profile
                                    information) and you can remove individual
                                    activities from view on the Services without
                                    deleting your account. For example, after
                                    you withdraw your consent to SportZentric
                                    processing your health-related information,
                                    SportZentric will delete all health-related
                                    information you upload. Following your
                                    deletion of your account, it may take up to
                                    90 days to fully delete your personal
                                    information and system logs from our
                                    systems. Additionally, we may retain
                                    information to comply with the law, prevent
                                    fraud, collect fees, resolve disputes,
                                    troubleshoot problems, assist with
                                    investigations, enforce the Terms of Service
                                    and take other actions permitted by law. The
                                    information we retain will be handled in
                                    accordance with this Privacy Policy.
                                    <br />
                                    Information connected to you that is no
                                    longer necessary and relevant to provide our
                                    Services may be de-identified or aggregated
                                    with other non-personal data to provide
                                    insights which are commercially valuable to
                                    SportZentric, such as statistics of the use
                                    of the Services. For example, we may retain
                                    publicly available segments or routes and
                                    other depersonalized geolocation information
                                    to continue to improve the Services and we
                                    use aggregated information in SportZentric
                                    Metro and our Global Heatmap. This
                                    information will be de-associated with your
                                    name and other identifiers.
                                </p>

                                <h4>Other SportZentric Sites </h4>
                                <p>
                                    SportZentric maintains certain websites that
                                    can be accessed outside of{" "}
                                    <a href="https://sportzentric.com">
                                        www.Sportzentric.com
                                    </a>{" "}
                                    (the “Other Sites”) based on the discretion
                                    on SportZentric. The Other Sites maintain
                                    the look and feel of the Services, but are
                                    hosted by outside service providers with
                                    their own terms and privacy policies. If you
                                    interact with the Other Sites, your
                                    information may be stored, processed, or
                                    shared outside of the Services. If you
                                    interact with the Other Sites, you
                                    acknowledge that you may be subject to the
                                    terms and conditions and policies applicable
                                    to such Other Site. Please be aware that any
                                    personal information you submit to the Other
                                    Sites may be read, collected, or used by
                                    other users of these forums indefinitely,
                                    and could be used to send you unsolicited
                                    messages. SportZentric is not responsible
                                    for the personal information you choose to
                                    submit via the Other Sites.
                                </p>

                                <h4>Privacy Policy Information </h4>
                                <p>
                                    SportZentric reserves the right to modify
                                    this Privacy Policy at any time. Please
                                    review it occasionally. If SportZentric
                                    makes changes to this Privacy Policy, the
                                    updated Privacy Policy will be posted on the
                                    Services in a timely manner and, if we make
                                    material changes, we will provide a
                                    prominent notice. If you object to any of
                                    the changes to this Privacy Policy, you
                                    should stop using the Services and delete
                                    your account.
                                </p>
                            </section>
                        ) : null}
                    </div>
                </div>
            </PrivacyPolicySection>
        </>
    );
}

export default PrivacyPolicy;
