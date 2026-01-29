import { useState } from "react";
import { NumericInput } from "./components/NumericInput";
import samuelAvatar from "./assets/samuel.png";

function App() {
  const [hours, setHours] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="flex min-h-screen items-center justify-center p-5">
      <div className="flex items-center gap-4">
        <img
          src={samuelAvatar}
          alt="Samuel"
          className={`size-12 rounded-full object-cover transition-shadow ${
            isFocused ? "ring-brand ring-1 ring-offset-2" : ""
          }`}
        />
        <div className="flex flex-col gap-1">
          <label
            htmlFor="hours-input"
            className={`cursor-pointer text-xs font-semibold tracking-wide uppercase transition-colors ${
              isFocused ? "text-brand" : "text-gray-900"
            }`}
          >
            SAMUEL IS
          </label>
          <div className="flex items-center gap-2">
            <NumericInput
              id="hours-input"
              value={hours}
              onChange={setHours}
              onFocusChange={setIsFocused}
            />
            <span className="text-base text-gray-700">years old</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
