def migrate(cr, version):
    """
    Odoo 19 turned "Default Recipients" on by default in the mail templates.
    The PT payslip template that a new installation created then sent the
    payslip to the default recipients of the payslip, and a payslip has none.
    The template sends it to the private email of the employee (email_to).
    """
    cr.execute(
        """
        UPDATE mail_template template
        SET use_default_to = FALSE
        FROM ir_model_data imd
        WHERE imd.model = 'mail.template'
            AND imd.module = 'ptplus_payroll'
            AND imd.name = 'email_template_edi_hr_payroll_pt'
            AND imd.res_id = template.id
        """
    )
