export default function PrivacyPage() {
  return (
    <section className="flex flex-col gap-10 px-[8%] py-10">
      <div className="flex flex-col items-center gap-4">
        <h1 className="mt-4">Updated: July 28, 2026</h1>
        <h1 className="text-4xl font-semibold">Privacy Policy</h1>
      </div>

      <Point
        title="1. Introduction"
        discription="ThoughtO is an application designed to help users capture, organize, and manage their thoughts. We respect your privacy and are committed to collecting as little information as possible."
      />

      <Point
        title="2. Information We Collect"
        discription="ThoughtO does not collect, transmit, or store your thoughts or personal information on external servers. All your data is stored locally on your device."
      />

      <Point
        title="3. Local Data Storage"
        discription="ThoughtO stores data locally on your device to provide its core functionality. This may include:"
      >
        <ul className="flex list-disc flex-col gap-2 pl-8 text-lg">
          <li>Thoughts and notes</li>
          <li>Collections</li>
          <li>Favorites or pinned items</li>
          <li>Application settings</li>
          <li>Theme preferences</li>
        </ul>
      </Point>

      <Point
        title="4. Internet Connectivity"
        discription="ThoughtO can be used without an internet connection. The application does not upload your thoughts or personal data to any cloud service."
      />

      <Point
        title="5. Sharing"
        discription="If you choose to use the Share feature, the selected content is shared only through the applications or services you choose on your device. ThoughtO does not receive or store the content you share."
      />

      <Point
        title="6. Third-Party Services"
        discription="ThoughtO does not use third-party analytics, advertising, or tracking services."
      />

      <Point
        title="7. Data Security"
        discription="Your data remains on your device. While we take reasonable steps to provide a secure application, you are responsible for securing your device and any backups you create."
      />

      <Point
        title="8. Data Deletion"
        discription="You can delete individual thoughts or remove your data using the application's features. On most devices, uninstalling ThoughtO also removes its locally stored application data."
      />

      <Point
        title="9. Children's Privacy"
        discription="ThoughtO is not intended for children under 13 years of age."
      />

      <Point
        title="10. Changes to This Privacy Policy"
        discription="We may update this Privacy Policy from time to time. Any changes will be reflected by updating the 'Updated' date at the top of this page."
      />

      <Point
        title="11. Contact Information"
        discription="If you have any questions or concerns about this Privacy Policy, please contact us at: mudavathmaheshbabu002@gmail.com or info@kiespace.in"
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
