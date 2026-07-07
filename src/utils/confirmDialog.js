import swal from "sweetalert";

export const confirmDelete = ({ name, subject = "this item", text }) => {
  return swal({
    title: "Are you sure?",
    text: text || `You want to delete!\n${name}\nfrom ${subject}`,
    icon: "warning",
    buttons: ["Cancel", "OK"],
    dangerMode: true,
  });
};
