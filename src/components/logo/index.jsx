import s from "./style.module.css";
export function Logo({ image, title, subtitle, ...props }) {
  return (
    <>
      <div className={s.container} onClick={props.onClick}>
        <img className={s.img} src={image} alt="logo" />
        <div className={s.logo_txt}>{title}</div>
      </div>
      <div className={s.subtitle}>{subtitle}</div>
    </>
  );
}
