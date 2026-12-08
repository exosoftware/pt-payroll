from odoo.addons.ptplus_payroll.models.hr_payslip import SOCIAL_SECURITY_LEAVES


def migrate(cr, version):
    """
    Mark the time types of the Social Security leaves and count public
    holidays in their duration. The end stage runs once every module is loaded,
    so the list also holds the codes that other modules add to it. SQL skips the
    native check that refuses the change when existing leaves overlap public
    holidays: the duration of those leaves stays as it was.
    """
    cr.execute(
        """
        UPDATE hr_work_entry_type
        SET l10n_pt_social_security_leave = TRUE,
            include_public_holidays_in_duration = TRUE
        WHERE code IN %s
        """,
        (tuple(SOCIAL_SECURITY_LEAVES),),
    )
