import { supabase } from '../lib/supabase';

export const api = {
    employees: {
        async getAll() {
            const { data, error } = await supabase
                .from('employees')
                .select('*')
                .order('created_at', { ascending: false });
            if (error) throw error;
            return data;
        },

        async create(employee) {
            const { data, error } = await supabase
                .from('employees')
                .insert([employee])
                .select()
                .single();
            if (error) throw error;
            return data;
        },

        async delete(id) {
            const { error } = await supabase
                .from('employees')
                .delete()
                .eq('id', id);
            if (error) throw error;
        },

        async getCount() {
            const { count, error } = await supabase
                .from('employees')
                .select('*', { count: 'exact', head: true });
            if (error) throw error;
            return count;
        }
    },

    attendance: {
        async getByDate(date) {
            const { data, error } = await supabase
                .from('attendance')
                .select(`
          *,
          employees (
            full_name,
            employee_id,
            department
          )
        `)
                .eq('date', date);
            if (error) throw error;
            return data;
        },

        async mark(attendanceData) {
            const { data, error } = await supabase
                .from('attendance')
                .upsert(attendanceData, { onConflict: 'employee_id, date' })
                .select();
            if (error) throw error;
            return data;
        },

        async getHistory(employeeId) {
            const { data, error } = await supabase
                .from('attendance')
                .select('*')
                .eq('employee_id', employeeId)
                .order('date', { ascending: false });
            if (error) throw error;
            return data;
        },

        async getTodayStats() {
            const today = new Date().toISOString().split('T')[0];
            const { count, error } = await supabase
                .from('attendance')
                .select('*', { count: 'exact', head: true })
                .eq('date', today)
                .eq('status', 'Present');

            if (error) throw error;
            return count;
        }
    }
};
