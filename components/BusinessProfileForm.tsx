"use client";

import { ChangeEvent } from "react";
import type { BusinessProfile, TonePreset } from "@/types";

interface BusinessProfileFormProps {
  profile: BusinessProfile;
  onChange: (profile: BusinessProfile) => void;
}

const toneLabels: Record<TonePreset, string> = {
  friendly: "Friendly",
  professional: "Professional",
  enthusiastic: "Enthusiastic",
  concise: "Concise"
};

export function BusinessProfileForm({
  profile,
  onChange
}: BusinessProfileFormProps) {
  const handleInputChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    const updatedProfile: BusinessProfile = {
      ...profile,
      [name]: value
    } as BusinessProfile;
    onChange(updatedProfile);
  };

  const handleServicesChange = (event: ChangeEvent<HTMLInputElement>) => {
    const raw = event.target.value;
    const services = raw
      .split(",")
      .map((service) => service.trim())
      .filter(Boolean);
    onChange({
      ...profile,
      primaryServices: services
    });
  };

  const handleToneChange = (event: ChangeEvent<HTMLSelectElement>) => {
    onChange({
      ...profile,
      tone: event.target.value as TonePreset
    });
  };

  const updateFaq = (index: number, field: "question" | "answer", value: string) => {
    const updatedFaqs = profile.faqs.map((faq, idx) =>
      idx === index
        ? {
            ...faq,
            [field]: value
          }
        : faq
    );
    onChange({
      ...profile,
      faqs: updatedFaqs
    });
  };

  const addFaq = () => {
    onChange({
      ...profile,
      faqs: [...profile.faqs, { question: "", answer: "" }]
    });
  };

  const removeFaq = (index: number) => {
    const updatedFaqs = profile.faqs.filter((_, idx) => idx !== index);
    onChange({
      ...profile,
      faqs: updatedFaqs
    });
  };

  return (
    <section className="panel">
      <header className="panel__header">
        <div>
          <h2>Business Profile</h2>
          <p>Fine-tune how the assistant represents your brand on WhatsApp.</p>
        </div>
      </header>

      <div className="panel__content">
        <label className="field">
          <span className="field__label">Business name</span>
          <input
            name="businessName"
            value={profile.businessName}
            onChange={handleInputChange}
            placeholder="Aurora Wellness Spa"
          />
        </label>

        <label className="field">
          <span className="field__label">Brand description</span>
          <textarea
            name="description"
            value={profile.description}
            onChange={handleInputChange}
            rows={3}
          />
        </label>

        <label className="field">
          <span className="field__label">Primary services</span>
          <input
            value={profile.primaryServices.join(", ")}
            onChange={handleServicesChange}
            placeholder="therapeutic massages, facial treatments"
          />
          <small className="field__hint">Separate services with commas</small>
        </label>

        <div className="field-grid">
          <label className="field">
            <span className="field__label">Hours</span>
            <input
              name="hours"
              value={profile.hours}
              onChange={handleInputChange}
              placeholder="Monday to Saturday from 9 AM to 7 PM"
            />
          </label>
          <label className="field">
            <span className="field__label">Location</span>
            <input
              name="location"
              value={profile.location}
              onChange={handleInputChange}
              placeholder="1250 Ocean View Blvd"
            />
          </label>
        </div>

        <label className="field">
          <span className="field__label">Assistant tone</span>
          <select value={profile.tone} onChange={handleToneChange}>
            {Object.entries(toneLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>

        <div className="fieldset">
          <span className="fieldset__title">Escalation contact</span>
          <div className="field-grid">
            <label className="field">
              <span className="field__label">Name</span>
              <input
                value={profile.escalationContact.name}
                onChange={(event) =>
                  onChange({
                    ...profile,
                    escalationContact: {
                      ...profile.escalationContact,
                      name: event.target.value
                    }
                  })
                }
              />
            </label>
            <label className="field">
              <span className="field__label">Phone</span>
              <input
                value={profile.escalationContact.phone}
                onChange={(event) =>
                  onChange({
                    ...profile,
                    escalationContact: {
                      ...profile.escalationContact,
                      phone: event.target.value
                    }
                  })
                }
              />
            </label>
          </div>
          <label className="field">
            <span className="field__label">Email</span>
            <input
              value={profile.escalationContact.email}
              onChange={(event) =>
                onChange({
                  ...profile,
                  escalationContact: {
                    ...profile.escalationContact,
                    email: event.target.value
                  }
                })
              }
            />
          </label>
        </div>

        <div className="fieldset">
          <span className="fieldset__title">Frequently asked questions</span>
          <div className="faq-list">
            {profile.faqs.map((faq, index) => (
              <div key={index} className="faq-card">
                <div className="faq-card__header">
                  <span>FAQ {index + 1}</span>
                  <button
                    type="button"
                    className="text-button"
                    onClick={() => removeFaq(index)}
                  >
                    Remove
                  </button>
                </div>
                <label className="field">
                  <span className="field__label">Question</span>
                  <input
                    value={faq.question}
                    onChange={(event) =>
                      updateFaq(index, "question", event.target.value)
                    }
                    placeholder="Do you accept walk-ins?"
                  />
                </label>
                <label className="field">
                  <span className="field__label">Answer</span>
                  <textarea
                    value={faq.answer}
                    onChange={(event) =>
                      updateFaq(index, "answer", event.target.value)
                    }
                    rows={2}
                  />
                </label>
              </div>
            ))}
          </div>
          <button type="button" className="primary-button" onClick={addFaq}>
            Add FAQ
          </button>
        </div>
      </div>
    </section>
  );
}
