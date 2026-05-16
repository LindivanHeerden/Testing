export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          display_name: string;
          location: string | null;
          bio: string | null;
          personality_type_id: string | null;
          taken_at: string | null;
          created_at: string;
        };
        Insert: {
          id: string;
          display_name: string;
          location?: string | null;
          bio?: string | null;
          personality_type_id?: string | null;
          taken_at?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["profiles"]["Insert"]>;
      };
      personality_types: {
        Row: {
          id: string;
          number: string;
          name: string;
          tagline: string;
          traits: string[];
        };
        Insert: Database["public"]["Tables"]["personality_types"]["Row"];
        Update: Partial<Database["public"]["Tables"]["personality_types"]["Row"]>;
      };
      growth_tracks: {
        Row: {
          id: string;
          slug: string;
          name: string;
          description: string;
        };
        Insert: Database["public"]["Tables"]["growth_tracks"]["Row"];
        Update: Partial<Database["public"]["Tables"]["growth_tracks"]["Row"]>;
      };
      track_progress: {
        Row: {
          profile_id: string;
          track_id: string;
          level: number;
          unlocked: boolean;
          updated_at: string;
        };
        Insert: {
          profile_id: string;
          track_id: string;
          level?: number;
          unlocked?: boolean;
        };
        Update: Partial<Database["public"]["Tables"]["track_progress"]["Insert"]>;
      };
    };
  };
};
