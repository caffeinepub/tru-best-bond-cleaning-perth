import Time "mo:core/Time";
import Text "mo:core/Text";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";

actor {
  type Enquiry = {
    name : Text;
    email : Text;
    phone : Text;
    serviceType : Text;
    message : Text;
    timestamp : Time.Time;
  };

  let admin = Principal.fromText("2vxsx-fae");

  let enquiries = List.empty<Enquiry>();

  public shared ({ caller }) func submitEnquiry(name : Text, email : Text, phone : Text, serviceType : Text, message : Text) : async () {
    let enquiry : Enquiry = {
      name;
      email;
      phone;
      serviceType;
      message;
      timestamp = Time.now();
    };
    enquiries.add(enquiry);
  };

  public query ({ caller }) func getAllEnquiries() : async [Enquiry] {
    if (caller != admin) { Runtime.trap("Unauthorized access") };
    enquiries.toArray();
  };
};
