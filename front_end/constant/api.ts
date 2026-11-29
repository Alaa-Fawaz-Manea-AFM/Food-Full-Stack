import {
  IAdminDashboard,
  IAdminDashboardCounts,
  IPartialProduct,
} from "@/types";
import { toast } from "react-toastify";
import { SetStateAction } from "react";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import axios from "axios";
import { DataActions } from "@/actions/dataActions";

export const ROLE_ADMIN = process.env.NEXT_PUBLIC_ROLE_ADMIN;
export const formatDate = (createdAt: string) => {
  const date = new Date(createdAt);

  return date.toLocaleString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
};

export const addProduct = async (
  router: AppRouterInstance,
  productObj: IPartialProduct,
  setDisableBtn: React.Dispatch<SetStateAction<boolean>>,
  setProducts: React.Dispatch<SetStateAction<IAdminDashboard>>,
  setAdminCounts: React.Dispatch<SetStateAction<IAdminDashboardCounts | null>>,
) => {
  const imageCover = productObj.imageCover as File;
  try {
    setDisableBtn(true);
    const imgFormData = new FormData();
    imgFormData.append("folderName", "products");
    imgFormData.append("coverFileName", imageCover.name);
    imgFormData.append("file", imageCover);

    const uploadRes = await axios.post("/api/fileupload", imgFormData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    if (uploadRes.status !== 200 || !uploadRes.data?.images?.[0]?.url) {
      throw new Error(
        uploadRes.data?.msg || "Failed to upload image to Cloudinary",
      );
    }

    const finalProductObj = {
      ...productObj,
      categoryId: productObj.category?.id,
      imageCover: uploadRes.data.images[0].url,
      images: [],
    };

    const result = await DataActions(
      "post",
      "products",
      undefined,
      finalProductObj,
    );
    if (!result.success) {
      toast.error(result.message);
      setDisableBtn(false);
      return;
    }
    setProducts((pre: IAdminDashboard) => {
      if (!pre || !pre.products) {
        return {
          ...pre,
          products: [result?.data],
        };
      }

      return {
        ...pre,
        products: [result?.data, ...pre.products].slice(0, 10),
      };
    });

    setAdminCounts((pre) => {
      if (!pre) return pre;
      return {
        ...pre,
        productCounts: (pre.productCounts || 0) + 1,
      };
    });

    toast.success("Product added successfully");
    router.push("/admin");
  } catch (error) {
    if (axios.isAxiosError(error)) {
      toast.error(error.response?.data?.message || "Oops, Please try again");
    } else {
      toast.error("Oops, Please try again");
    }
  } finally {
    setDisableBtn(false);
  }
};

export const updateProduct = async (
  router: AppRouterInstance,
  productObj: IPartialProduct,
  setDisableBtn: React.Dispatch<SetStateAction<boolean>>,
  setProducts: React.Dispatch<SetStateAction<IAdminDashboard>>,
) => {
  try {
    setDisableBtn(true);

    let finalImageCover = productObj.imageCover;

    if (productObj.imageCover instanceof File) {
      const imgFormData = new FormData();
      imgFormData.append("folderName", "products");
      imgFormData.append("coverFileName", productObj.imageCover.name);
      imgFormData.append("file", productObj.imageCover);

      const uploadRes = await axios.post("/api/fileupload", imgFormData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (uploadRes.status === 200 && uploadRes.data?.images?.[0]?.url) {
        finalImageCover = uploadRes.data.images[0].url;
      } else {
        throw new Error("Failed to upload new image");
      }
    }

    const finalProductObj = {
      ...productObj,
      categoryId: productObj.category?.id,
      imageCover: finalImageCover,
      images: [],
    };

    const result = await DataActions(
      "patch",
      `products/${productObj.id}`,
      undefined,
      finalProductObj,
    );
    if (!result.success) {
      toast.error(result.message);
      return;
    }
    setProducts((pre: IAdminDashboard) => {
      if (!pre) return pre;
      return {
        ...pre,
        products: pre.products?.map((prod) =>
          prod.id === productObj.id ? { ...prod, ...finalProductObj } : prod,
        ),
      };
    });

    router.push("/admin");
    toast.success("Product Updated successfully");
  } catch (err) {
    if (axios.isAxiosError(err)) {
      toast.error(err.response?.data?.message || "Oops, Please try again");
    } else {
      toast.error("Oops, Please try again");
    }
  } finally {
    setDisableBtn(false);
  }
};
