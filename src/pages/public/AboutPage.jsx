const AboutPage = () => {
    return (
        <section className="bg-surface max-w-282 mx-auto text-text px-4 lg:px-0">
            <div className="w-full mx-auto space-y-12 mb-8">

                {/* Header */}
                <div className="text-center space-y-4 mt-8">
                    <h1 className="text-4xl font-bold text-primary-500">
                        About DailyTag
                    </h1>
                    <p className="text-muted max-w-2xl mx-auto">
                        DailyTag is a micro-task platform built to solve everyday problems
                        by connecting people who need help with those ready to help.
                    </p>
                </div>

                {/* About */}
                <div className="bg-page rounded-card border border-borderc p-8 space-y-4">
                    <p>
                        <span className="font-semibold text-primary-500">DailyTag</span> allows
                        anyone to post a task in simple text and instantly connect with nearby
                        students or helpers who can complete it.
                    </p>
                    <p className="text-muted italic">
                        Your problem, someone else’s earning.
                    </p>
                </div>

                {/* Mission */}
                <div className="bg-page border border-borderc rounded-card p-8 space-y-5">
                    <h2 className="text-2xl font-semibold text-primary-500">
                        Our Mission
                    </h2>
                    <p className="">
                        Our mission is to make everyday assistance accessible while enabling
                        fair and flexible earning opportunities—without long-term commitments.
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-muted">
                        <li>Provide instant help for small, time-sensitive tasks</li>
                        <li>Create flexible income opportunities for students and helpers</li>
                    </ul>
                </div>

                {/* Why DailyTag */}
                <div className="bg-page border border-borderc rounded-card p-8 space-y-4">
                    <h2 className="text-2xl font-semibold text-primary-500">
                        Why We Created DailyTag
                    </h2>
                    <p className="text-muted">
                        Everyday life involves countless small tasks that often get delayed
                        due to lack of time or support.
                    </p>
                    <p className="text-muted">
                        At the same time, many people—especially students—are actively looking
                        for simple ways to earn.
                    </p>
                    <p className="font-medium">
                        DailyTag was created to bridge this gap through a fast, local,
                        and reliable micro-task network.
                    </p>
                </div>

                {/* How It Works */}
                {/* How DailyTag Works */}
                <div className="rounded-card border border-borderc p-10 space-y-8 bg-page">
                    <h2 className="text-2xl font-semibold text-primary-500">
                        How DailyTag Works
                    </h2>

                    <div className="grid sm:grid-cols-2 gap-6">
                        {[
                            "Post your task in simple text",
                            "Nearby helpers accept the request",
                            "Chat to confirm details",
                            "Task gets completed and payment is earned",
                        ].map((step, index) => (
                            <div
                                key={index}
                                className="bg-surface border border-borderc rounded-card p-6"
                            >
                                <div className="text-sm font-medium text-primary-400">
                                    Step {index + 1}
                                </div>

                                <p className="mt-2 text-muted leading-relaxed">
                                    {step.includes("payment") ? (
                                        <>
                                            Task gets completed and{" "}
                                            <span className="text-money font-semibold">
                                                payment is earned
                                            </span>
                                        </>
                                    ) : (
                                        step
                                    )}
                                </p>
                            </div>
                        ))}
                    </div>

                    <p className="text-muted text-center font-medium">
                        Simple. Fast. Reliable.
                    </p>
                </div>


                {/* Who Is It For – Redesigned */}
                <div className="bg-page border border-borderc rounded-card p-8 space-y-6">
                    <h2 className="text-2xl font-semibold text-primary-500">
                        Who Is DailyTag For?
                    </h2>

                    <div className="grid sm:grid-cols-2 gap-6">
                        <div>
                            <h3 className="font-semibold">College Students</h3>
                            <p className="text-muted text-sm">
                                Earn money by completing small, flexible tasks around you.
                            </p>
                        </div>

                        <div>
                            <h3 className="font-semibold">Teachers & Office Staff</h3>
                            <p className="text-muted text-sm">
                                Get quick help for daily errands and academic support tasks.
                            </p>
                        </div>

                        <div>
                            <h3 className="font-semibold">Elderly Individuals</h3>
                            <p className="text-muted text-sm">
                                Receive assistance for daily activities and urgent needs.
                            </p>
                        </div>

                        <div>
                            <h3 className="font-semibold">Shopkeepers & Small Businesses</h3>
                            <p className="text-muted text-sm">
                                Find temporary helpers, runners, or on-demand assistance.
                            </p>
                        </div>

                        <div className="sm:col-span-2">
                            <h3 className="font-semibold">Anyone with a Daily Task</h3>
                            <p className="text-muted text-sm">
                                If you need help with something small but important, DailyTag is for you.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Vision */}
                <div className="bg-primary-500 text-white rounded-card p-8 space-y-4">
                    <h2 className="text-2xl font-semibold">Our Vision</h2>
                    <p>
                        We aim to build India’s most trusted micro-task network—where getting
                        help is easy and earning is accessible to all.
                    </p>
                    <p className="font-medium">
                        DailyTag is more than a platform; it’s a community built on trust,
                        support, and opportunity.
                    </p>
                </div>

            </div>
        </section>
    )
}

export default AboutPage