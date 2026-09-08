import { useState, useEffect } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";
import { indiaStatesDistricts, getStates, getDistrictsByState } from "@/data/india-states-districts";

interface LocationSelectorProps {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  className?: string;
  showTags?: boolean;
}

export function LocationSelector({ value, onChange, placeholder = "Select location", className, showTags = false }: LocationSelectorProps) {
  const [selectedState, setSelectedState] = useState<string>("");
  const [selectedDistrict, setSelectedDistrict] = useState<string>("");
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  
  const states = getStates();
  
  // Parse value to extract state and district
  useEffect(() => {
    if (value && value.includes(",")) {
      const [state, district] = value.split(",").map(s => s.trim());
      setSelectedState(state);
      setSelectedDistrict(district);
      if (showTags && !selectedLocations.includes(value)) {
        setSelectedLocations([...selectedLocations, value]);
      }
    } else if (value && !value.includes(",")) {
      setSelectedState(value);
      setSelectedDistrict("");
      if (showTags && value !== "all" && !selectedLocations.includes(value)) {
        setSelectedLocations([...selectedLocations, value]);
      }
    }
  }, [value]);
  
  const handleStateChange = (state: string) => {
    setSelectedState(state);
    setSelectedDistrict(""); // Reset district when state changes
    if (onChange) {
      if (state === "all") {
        onChange("all"); // Send "all" for all states
        if (showTags) {
          setSelectedLocations(["All India"]);
        }
      } else {
        onChange(state); // Send state as value
        if (showTags && state !== "all") {
          setSelectedLocations([...selectedLocations, state]);
        }
      }
    }
  };
  
  const handleDistrictChange = (district: string) => {
    setSelectedDistrict(district);
    if (onChange) {
      if (district === "all") {
        onChange(selectedState); // Send only state for all districts
        if (showTags) {
          setSelectedLocations([...selectedLocations.filter(loc => !loc.includes(selectedState)), selectedState]);
        }
      } else {
        const locationValue = `${selectedState}, ${district}`;
        onChange(locationValue); // Send state, district as value
        if (showTags) {
          setSelectedLocations([...selectedLocations.filter(loc => !loc.includes(selectedState)), locationValue]);
        }
      }
    }
  };

  const handleRemoveLocation = (locationToRemove: string) => {
    setSelectedLocations(selectedLocations.filter(loc => loc !== locationToRemove));
  };

  return (
    <div className="space-y-2">
      {showTags && selectedLocations.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {selectedLocations.map((location) => (
            <Badge key={location} variant="secondary" className="flex items-center gap-1">
              {location}
              <button
                onClick={() => handleRemoveLocation(location)}
                className="ml-1 hover:text-red-500"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
        </div>
      )}
      <Select value={selectedState} onValueChange={handleStateChange}>
        <SelectTrigger className={className}>
          <SelectValue placeholder={placeholder || "Select State"} />
        </SelectTrigger>
        <SelectContent className="max-h-96">
          <SelectItem value="all">All India</SelectItem>
          {states.map((state) => (
            <SelectItem key={state} value={state}>
              {state}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      
      {selectedState && selectedState !== "all" && (
        <Select value={selectedDistrict} onValueChange={handleDistrictChange}>
          <SelectTrigger className={className}>
            <SelectValue placeholder="Select District" />
          </SelectTrigger>
          <SelectContent className="max-h-96">
            <SelectItem value="all">All Districts</SelectItem>
            {getDistrictsByState(selectedState).map((district) => (
              <SelectItem key={district} value={district}>
                {district}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}
    </div>
  );
}