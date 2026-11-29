"use client";

import {
  changePassword,
  updateName,
  type FormState,
} from "@/app/admin/profile-actions";
import { useActionState, useState } from "react";
import { Eye, EyeOff } from "lucide-react";

const field =
  "h-11 w-full rounded-xl border border-[#18382f]/25 bg-white px-4 text-sm outline-none transition focus:border-accent disabled:bg-[#f4f1ea] disabled:text-[#87908b]";
const label = "mb-1.5 block text-xs font-bold text-[#32453f]";
const button =
  "h-11 rounded-xl bg-brand px-5 text-sm font-semibold text-white transition hover:bg-brand/90 disabled:opacity-50";
function PasswordField({
  title,
  name,
  autoComplete,
  minLength,
}: {
  title: string;
  name: string;
  autoComplete: string;
  minLength?: number;
}) {
  const [show, setShow] = useState(false);

  return (
    <label className="block">
      <span className={label}>{title}</span>
      <span className="relative block">
        <input
          name={name}
          type={show ? "text" : "password"}
          required
          minLength={minLength}
          autoComplete={autoComplete}
          className={`${field} pr-12`}
        />
        <button
          type="button"
          onClick={() => setShow(!show)}
          aria-label={show ? "Hide password" : "Show password"}
          aria-pressed={show}
          className="absolute right-2 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-lg text-[#78817b] transition hover:text-brand"
        >
          {show ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </span>
    </label>
  );
}
function Message({ state }: { state: FormState }) {
  if (state.error)
    return (
      <p
        role="alert"
        className="rounded-xl border border-[#a45134]/30 bg-[#fff5f1] px-3 py-2 text-xs text-accent"
      >
        {state.error}
      </p>
    );
  if (state.ok)
    return (
      <p
        role="status"
        className="rounded-xl border border-[#2c6a4a]/30 bg-[#e5f0e9] px-3 py-2 text-xs text-brand"
      >
        {state.ok}
      </p>
    );
  return null;
}

export default function ProfileForm({
  user,
}: {
  user: { name: string; email: string };
}) {
  const [nameState, nameAction, namePending] = useActionState(updateName, {});
  const [passState, passAction, passPending] = useActionState(
    changePassword,
    {},
  );

  return (
    <div className="space-y-5">
      {/* name */}
      <section className="rounded-2xl border border-[#18382f]/20 shadow bg-white p-5">
        <h3 className="font-serif text-lg text-brand">Your name</h3>
        <p className="mt-1 text-xs text-[#78817b]">
          Shown in the studio header.
        </p>

        <form action={nameAction} key={user.name} className="mt-4 space-y-3">
          <label className="block">
            <span className={label}>Name</span>
            <input
              name="name"
              defaultValue={user.name}
              required
              maxLength={60}
              placeholder="Your name"
              className={field}
            />
          </label>
          {/* <label className="block">
            <span className={label}>Email</span>
            <input  value={user.email} disabled readOnly className={field} />
          </label> */}
          <Message state={nameState} />
          <button disabled={namePending} className={button}>
            {namePending ? "Saving…" : "Save name"}
          </button>
        </form>
      </section>

      {/* password */}
      <section className="rounded-2xl border border-[#18382f]/20 shadow bg-white p-5">
        <h3 className="font-serif text-lg text-brand">Password</h3>
        <p className="mt-1 text-xs text-[#78817b]">
          Use at least 8 characters.
        </p>

        <form action={passAction} className="mt-4 space-y-3">
          <PasswordField
            title="Current password"
            name="current"
            autoComplete="current-password"
          />
          <PasswordField
            title="New password"
            name="next"
            autoComplete="new-password"
            minLength={8}
          />
          <PasswordField
            title="Confirm new password"
            name="confirm"
            autoComplete="new-password"
            minLength={8}
          />
          <Message state={passState} />
          <button disabled={passPending} className={button}>
            {passPending ? "Changing…" : "Change password"}
          </button>
        </form>
      </section>
    </div>
  );
}
