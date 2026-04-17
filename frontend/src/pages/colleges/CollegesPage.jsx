import { useState } from "react";
import toast from "react-hot-toast";
import ModulePage from "../ModulePage";
import { customApi } from "../../api/crudApi";

function CollegeContactsPanel() {
  const [collegeId, setCollegeId] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [contacts, setContacts] = useState([]);

  const loadContacts = async () => {
    if (!collegeId) return;
    try {
      const data = await customApi.list(`/college-contacts/${collegeId}`);
      setContacts(data);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load contacts");
    }
  };

  const addContact = async (event) => {
    event.preventDefault();
    try {
      await customApi.create("/college-contacts", {
        CollegeID: Number(collegeId),
        ContactNumber: contactNumber
      });
      toast.success("Contact added");
      setContactNumber("");
      loadContacts();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to add contact");
    }
  };

  const deleteContact = async (contactId) => {
    try {
      await customApi.remove(`/college-contacts/${contactId}`);
      toast.success("Contact deleted");
      loadContacts();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete contact");
    }
  };

  return (
    <section className="space-y-4 rounded-2xl border border-campus-700 bg-campus-800/80 p-5 shadow-glow">
      <h3 className="font-display text-2xl text-slate-100">College Contact Numbers</h3>
      <div className="flex flex-wrap gap-3">
        <input
          type="number"
          placeholder="College ID"
          value={collegeId}
          onChange={(event) => setCollegeId(event.target.value)}
          className="rounded-xl border border-campus-700 bg-campus-900/70 px-3 py-2 text-slate-100"
        />
        <button type="button" onClick={loadContacts} className="rounded-xl bg-campus-500 px-4 py-2 text-white">
          Load Contacts
        </button>
      </div>

      <form onSubmit={addContact} className="flex flex-wrap gap-3">
        <input
          type="text"
          placeholder="Contact Number"
          value={contactNumber}
          onChange={(event) => setContactNumber(event.target.value)}
          className="rounded-xl border border-campus-700 bg-campus-900/70 px-3 py-2 text-slate-100"
          required
        />
        <button type="submit" className="rounded-xl bg-accent-500 px-4 py-2 font-semibold text-campus-900">
          Add Contact
        </button>
      </form>

      <div className="grid gap-2">
        {contacts.length === 0 ? (
          <p className="text-sm text-slate-300">No contacts loaded for selected college.</p>
        ) : (
          contacts.map((contact) => (
            <div key={contact.ContactID} className="flex items-center justify-between rounded-xl bg-campus-900/80 px-3 py-2">
              <span>{contact.ContactNumber}</span>
              <button
                type="button"
                onClick={() => deleteContact(contact.ContactID)}
                className="rounded-lg bg-rose-500 px-3 py-1 text-xs font-semibold text-white"
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </section>
  );
}

function CollegesPage() {
  return (
    <div className="space-y-6">
      <ModulePage
        title="College Management"
        resource="colleges"
        rowKey="CollegeID"
        sortBy="CollegeName"
        fields={[
          { name: "CollegeName", label: "College Name" },
          { name: "Address", label: "Address" }
        ]}
        columns={[
          { key: "CollegeID", label: "College ID" },
          { key: "CollegeName", label: "College Name" },
          { key: "Address", label: "Address" }
        ]}
      />
      <CollegeContactsPanel />
    </div>
  );
}

export default CollegesPage;
