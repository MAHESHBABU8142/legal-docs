export default function PrivacyPage() {
  return (
    <section className="flex flex-col gap-10 px-[8%] py-10">
      <div className="flex flex-col items-center gap-4">
        <h1 className="mt-4">Updated: June 02 2026</h1>
        <h1 className="text-4xl font-semibold"> Privacy Policy</h1>
      </div>
      <Point
        title="1. Introduction"
        discription="ThoughtO is a desktop application designed to help users capture and organize thoughts. We respect your privacy and aim to collect as little data as possible."
      />
      <Point
        title="2. Data Collection"
        discription="ThoughtO does not collect, transmit, or store your thoughts on external servers.
          All thoughts and application data are stored locally on your device."
      />

      <Point
        title="3. Local Data Storage"
        discription="
        houghtO stores data locally on your device to provide core functionality.
        This may include:
        "
      >
        <ul className="list-disc pl-8 text-lg flex flex-col gap-2">
          <li>Thoughts and notes</li>
          <li>Favorites</li>
          <li>Categories or tags</li>
          <li>Application settings</li>
          <li>Theme preferences</li>
        </ul>
      </Point>

      <Point
        title="4. Internet Connectivity"
        discription="
        ThoughtO can be used without an internet connection.
         The application does not upload your thoughts to any cloud service.
        "
      />
      <Point
        title="5. Third-Party Services"
        discription="ThoughtO does not use third-party analytics, advertising, or tracking services."
      />
      <Point
        title="6. Data Security"
        discription="
        Your data remains on your device.
        While we take reasonable steps to provide a secure application, users are responsible for securing their own devices."
      />
      <Point
        title="7. Data Deletion"
        discription="
        Users can delete individual thoughts or clear all application data through the application settings.
        Uninstalling the application may not automatically remove all locally stored data.
        "
      />
      <Point
        title="8. Children's Privacy"
        discription="
        ThoughtO is not directed toward children under 13 years of age.
        "
      />
      <Point
        title="9. Changes to this Privacy Policy"
        discription="
      We may update this Privacy Policy from time to time. Changes will be reflected by updating the effective date.
        "
      />
      <Point
        title="10. Contact Information"
        discription="
      If you have any questions or concerns about this Privacy Policy, please contact us at mudavathmaheshbabu002@gmail.com
        "
      />
    </section>
  );
}

function Point({
  title,
  discription,
  children,
}: {
  title: string;
  discription?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-2xl font-semibold">{title}</h2>
      <p className="text-lg">{discription}</p>
      {children}
    </div>
  );
}
