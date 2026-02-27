import Array "mo:core/Array";
import Time "mo:core/Time";

actor {
  type ContactEntry = {
    name : Text;
    phoneOrEmail : Text;
    message : Text;
    timestamp : Time.Time;
  };

  var contacts : [ContactEntry] = [];

  public shared ({ caller }) func saveContact(name : Text, phoneOrEmail : Text, message : Text) : async () {
    let contact : ContactEntry = {
      name;
      phoneOrEmail;
      message;
      timestamp = Time.now();
    };
    contacts := contacts.concat([contact]);
  };

  public query ({ caller }) func getContacts() : async [ContactEntry] {
    contacts;
  };
};
